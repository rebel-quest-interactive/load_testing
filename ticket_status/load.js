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

// Lee el archivo de tickets (uno por línea). open() es global en k6.
const tickets = open(__ENV.TICKETS_FILE || 'tickets.txt', 'utf8')
  .split('\n')
  .map(l => l.trim())
  .filter(l => l !== '');

export let options = {
  stages: [
    { duration: '2m', target: 50 },   // Ramp-up inicial
    { duration: '5m', target: 50 },   // Periodo estable
    { duration: '1m', target: 100 },  // Pico inesperado
    { duration: '1m', target: 50 },   // Regreso a estabilidad
    { duration: '4m', target: 50 },   // Mantiene 50 VUs
    { duration: '2m', target: 0 },    // Ramp-down final
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],
    http_req_failed:   ['rate<0.01'],
  },
};

// Genera MD5 hex de la concatenación con ';'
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
  // 1) Autenticación POS
  const posParams = {
    uaID:       UA_ID,
    uaID_pass:  UA_ID_PASS,
    unitId:     UNIT_ID,
    operatorId: OPERATOR_ID,
  };
  const checksum = generateChecksum(posParams, AUTH_SALT);
  const body     = JSON.stringify({ ...posParams, checksum });

  console.log('📤 POS AUTH REQUEST:\n', body);
  const res = http.post(`${BASE_URL}/posAuthentication`, body, {
    headers: { 'Content-Type': 'application/json' },
  });
  console.log('📥 POS AUTH RESPONSE:', res.status, res.body);
  check(res, { 'pos auth 200': (r) => r.status === 200 });

  // Extrae el token de la URL devuelta en `page=...?token=...`
  const json = res.json();
  const m = json.page.match(/token=([^&]+)/);
  if (!m) {
    throw new Error(`No se encontró token en la respuesta POS: ${res.body}`);
  }
  return m[1];
}

export default function (token) {
  // Selecciona el ticket para esta iteración
  const ticketId = tickets[__ITER % tickets.length];

  // Calcula checksum para el estado del ticket
  const checksum_status = md5([ticketId, AUTH_SALT].join(';'), 'hex');

  const url = `${BASE_URL}/ticket/status/${ticketId}?checksum=${checksum_status}`;
  console.log(`\n📤 TICKET STATUS REQUEST → GET ${url}`);
  const res = http.get(url, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept':        'application/json',
    },
  });
  console.log('📥 RESPONSE:', res.status, res.body);

  check(res, {
    'status 200/201':    (r) => r.status === 200 || r.status === 201,
    'duration < 500ms':  (r) => r.timings.duration < 500,
  });

  sleep(1);
}

export function handleSummary(data) {
  return {
    'ticket_status.html': htmlReport(data),
  };
}
