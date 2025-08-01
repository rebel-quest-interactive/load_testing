import http from 'k6/http';
import { check, sleep } from 'k6';
import { md5 } from 'k6/crypto';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

// --- CONFIGURACIÓN ---
const BASE_URL    = 'https://rqapi-081407fafc81.herokuapp.com/api/v1';
const AUTH_SALT   = 'FGEx66rN3BrTB8o4iaRcsXWqLUCdAwL2XnUN3YHqPQmnJaAgCvg8v3h0fuA7u4uB';
const UA_ID       = '6db12b41-8003-4501-b658-26e40157f781';
const UA_ID_PASS  = 'hashedpassword1';
const UNIT_ID     = 'client_074';
const OPERATOR_ID = '68532336b570565c2f462fb1';

export let options = {
  vus: 100,
  iterations: 4000,
  thresholds: {
    'http_req_duration': ['p(95)<500'],
    'http_req_failed':   ['rate<0.01'],
  },
};

// Función para generar checksum
function generateChecksum(params, salt) {
  const baseString = [
    params.uaID,
    params.uaID_pass,
    params.unitId,
    params.operatorId,
    salt,
  ].join(';');
  return md5(baseString, 'hex');
}

export function setup() {
  const posParams = {
    uaID:       UA_ID,
    uaID_pass:  UA_ID_PASS,
    unitId:     UNIT_ID,
    operatorId: OPERATOR_ID,
  };

  const checksum = generateChecksum(posParams, AUTH_SALT);
  const body = JSON.stringify({ ...posParams, checksum });

  console.log('📤 Autenticando POS...');
  const res = http.post(`${BASE_URL}/posAuthentication`, body, {
    headers: { 'Content-Type': 'application/json' },
  });

  check(res, { 'Autenticación POS exitosa (200)': (r) => r.status === 200 });

  const json = res.json();
  const m = json.page.match(/token=([^&]+)/);
  if (!m) throw new Error(`❌ No se encontró token en la respuesta: ${res.body}`);

  return m[1]; // token
}

export default function (token) {
  const now = new Date();
  const fromISO = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 5, 0, 0).toISOString();
  const toISO   = new Date().toISOString();

  const checksum = md5(`${AUTH_SALT}`, 'hex');

  const url = `${BASE_URL}/lotteries?checksum=${checksum}&limit=6&page=1&from=${encodeURIComponent(fromISO)}&to=${encodeURIComponent(toISO)}`;

  console.log(`\n📤 LOTTERIES REQUEST → GET ${url}`);
  const res = http.get(url, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept':        'application/json',
    },
  });

  console.log('📥 RESPONSE STATUS:', res.status);
  check(res, {
    'status 200/201':   (r) => r.status === 200 || r.status === 201,
    'duración < 500ms': (r) => r.timings.duration < 500,
  });

  sleep(1);
}

export function handleSummary(data) {
  return {
    'lotteries_report.html': htmlReport(data),
  };
}