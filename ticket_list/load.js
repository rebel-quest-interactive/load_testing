import http from 'k6/http';
import { sleep, check } from 'k6';
// 1) Importa htmlReport desde k6-reporter
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const BASE_URL   = 'https://rqapi-081407fafc81.herokuapp.com/api/v1/ticket'; 
const AUTH_TOKEN = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bml0SWQiOiJjbGllbnRfMDgxIiwidXVpZCI6ImU1N2MzYjc3LWQzODQtNDBmZC04M2Y2LTIwNjBhZDQ0MzI3YiIsImV4dFRva2VuIjoiZXlKaGJHY2lPaUpJVXpJMU5pSXNJblI1Y0NJNklrcFhWQ0o5LmV5SjFibWwwU1dRaU9pSmpiR2xsYm5SZk1EZ3hJaXdpZFhWcFpDSTZJbVZtTjJFNU5UbGtMV1pqT0RJdE5EY3pOeTA0TlRoakxUSmhOVFU0TmpFMU5EVXhNQ0lzSW1saGRDSTZNVGMxTXpFeU16TTJPQ3dpWlhod0lqb3hOelV6TWpBNU56WTRmUS5jcEZpb2c4UHUtWC1JRDN5UnJOZy1aa3FVSWROVGE3U3EtSXpNR0tPRWNJIiwiY3JlZGl0IjoiMTAwMDAiLCJjdXJyZW5jeSI6IlVTRCIsIm9wZXJhdG9ySWQiOiI2ODUzMjMzNmI1NzA1NjVjMmY0NjJmYjEiLCJ0b2tlbklkIjoiZjA1NGRkMzEtYzNhYy00NjhkLTg1MDYtYzZlZGQxMDAwYWE4IiwidHlwZSI6ImFjY2VzcyIsImlhdCI6MTc1MzEyMzM2OCwiZXhwIjoxNzUzMjA5NzY4fQ.yEtHtr5AdYgHsU1LhC5fnoQjGg_WjhVDXbJ0liauvQI';

const QUERY = '?checksum=40068f94a225aaa7ca067375b7180848&limit=5&page=1&from=2025-07-21T05%3A00%3A00.000Z&to=2025-07-21T18%3A55%3A46.824Z';

export let options = {
  stages: [
    { duration: '2m', target: 50 },
    { duration: '5m', target: 50 },
    { duration: '1m', target: 100 },
    { duration: '1m', target: 50 },
    { duration: '4m', target: 50 },
    { duration: '2m', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],
    http_req_failed:   ['rate<0.01'],
  },
};

export default function () {
  const url = `${BASE_URL}${QUERY}`;

  console.log('📤 REQUEST → GET ' + url);
  console.log('HEADERS:', JSON.stringify({
    Authorization: AUTH_TOKEN,
    Accept:        'application/json',
    'Content-Type': 'application/json',
  }, null, 2));

  const res = http.get(url, {
    headers: {
      'Authorization': AUTH_TOKEN,
      'Accept':        'application/json',
      'Content-Type':  'application/json',
    },
  });

  console.log('📥 RESPONSE → status:', res.status);
  console.log('BODY:', res.body);

  check(res, {
    'status 200':       (r) => r.status === 200,
    'duración < 500ms': (r) => r.timings.duration < 500,
  });

  sleep(1);
}

export function handleSummary(data) {
  return {
    'listLatest.html': htmlReport(data),
  };
}