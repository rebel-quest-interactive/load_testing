import http from 'k6/http';
import { sleep, check } from 'k6';
// 1) Importa htmlReport desde k6-reporter
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';  // :contentReference[oaicite:0]{index=0}

// -----------------------------
// Configuración de entorno
// -----------------------------
const BASE_URL    = 'https://rqapi-081407fafc81.herokuapp.com'; 
const ENDPOINT    = '/api/v1/operator/68532336b570565c2f462fb1';
const CHECKSUM    = '?checksum=b493a332b35a318e4e12420c7b6c139a';
const URL         = `${BASE_URL}${ENDPOINT}${CHECKSUM}`;
const AUTH_TOKEN = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bml0SWQiOiJjbGllbnRfMDgxIiwidXVpZCI6ImI2NjBlNjE3LTIxNzctNDVhMS04NjVlLTllMDYxNTAwZWNkNiIsImV4dFRva2VuIjoiZXlKaGJHY2lPaUpJVXpJMU5pSXNJblI1Y0NJNklrcFhWQ0o5LmV5SjFibWwwU1dRaU9pSmpiR2xsYm5SZk1EZ3hJaXdpZFhWcFpDSTZJalEwT1RVek5tTmxMV000WmpJdE5HRTNZUzFpWTJaaUxXWmxOMkUwWkRVNE5UazBaQ0lzSW1saGRDSTZNVGMxTXpFek1UVTNOU3dpWlhod0lqb3hOelV6TWpFM09UYzFmUS5JLWtfVWtEM3hBWHNoUGF2TGdkR3ZwWkpCUGllLThKSWFUR0JOZXd2OHRZIiwiY3JlZGl0IjoiMTAwMDAiLCJjdXJyZW5jeSI6IlVTRCIsIm9wZXJhdG9ySWQiOiI2ODUzMjMzNmI1NzA1NjVjMmY0NjJmYjEiLCJ0b2tlbklkIjoiMDhlMTQyNzctNTY5Zi00YjgyLTllNzEtMzIyZWQxNGFjNWMxIiwidHlwZSI6ImFjY2VzcyIsImlhdCI6MTc1MzEzMTU3NSwiZXhwIjoxNzUzMjE3OTc1fQ.SIbM8zM20d6BrEUQoIIRnYVUUSvMah4hCQcnvCG1s54';

// -----------------------------
// Opciones de ejecución k6
// -----------------------------
export let options = {
  vus: 100,
  iterations: 1000000, // Ejecuta exactamente 4000 requests
  thresholds: {
    'http_req_duration': ['p(95)<500'],
    'http_req_failed':   ['rate<0.01'],
  },
  thresholds: {
    'http_req_duration': ['p(95)<500'],
    'http_req_failed':   ['rate<0.01'],
  },
};

// -----------------------------
// Función principal de prueba
// -----------------------------
export default function () {
  const headers = {
    'Authorization':    AUTH_TOKEN,
    'Accept':           'application/json',
    'Content-Type':     'application/json',
    'Accept-Encoding':  'gzip, deflate, br',
    'Accept-Language':  'es-419,es;q=0.9',
    'User-Agent':       'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
    'Origin':           'https://rquitrealt-5c8b72ae59be.herokuapp.com',
    'Referer':          'https://operator-mock.alproject.co/pos-page',
  };

  // 1) Ejecuta la petición GET
  let res = http.get(URL, { headers });

  // 2) Validaciones
  check(res, {
    'status es 200':  (r) => r.status === 200,
    'duración < 500': (r) => r.timings.duration < 500,
  });

  sleep(1);
}

// 3) handleSummary(): genera el reporte HTML al terminar
export function handleSummary(data) {
  return {
    'auth_load_dominicana.html': htmlReport(data),
  };
}  // :contentReference[oaicite:1]{index=1}
