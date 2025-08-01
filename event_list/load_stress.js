import http from 'k6/http';
import { sleep, check } from 'k6';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const BASE_URL   = 'https://rqapi-081407fafc81.herokuapp.com/api/v1/lotteries/event-list';
const TOKEN      = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bml0SWQiOiJjbGllbnRfMDgxIiwidXVpZCI6ImU1N2MzYjc3LWQzODQtNDBmZC04M2Y2LTIwNjBhZDQ0MzI3YiIsImV4dFRva2VuIjoiZXlKaGJHY2lPaUpJVXpJMU5pSXNJblI1Y0NJNklrcFhWQ0o5LmV5SjFibWwwU1dRaU9pSmpiR2xsYm5SZk1EZ3hJaXdpZFhWcFpDSTZJbVZtTjJFNU5UbGtMV1pqT0RJdE5EY3pOeTA0TlRoakxUSmhOVFU0TmpFMU5EVXhNQ0lzSW1saGRDSTZNVGMxTXpFeU16TTJPQ3dpWlhod0lqb3hOelV6TWpBNU56WTRmUS5jcEZpb2c4UHUtWC1JRDN5UnJOZy1aa3FVSWROVGE3U3EtSXpNR0tPRWNJIiwiY3JlZGl0IjoiMTAwMDAiLCJjdXJyZW5jeSI6IlVTRCIsIm9wZXJhdG9ySWQiOiI2ODUzMjMzNmI1NzA1NjVjMmY0NjJmYjEiLCJ0b2tlbklkIjoiZjA1NGRkMzEtYzNhYy00NjhkLTg1MDYtYzZlZGQxMDAwYWE4IiwidHlwZSI6ImFjY2VzcyIsImlhdCI6MTc1MzEyMzM2OCwiZXhwIjoxNzUzMjA5NzY4fQ.yEtHtr5AdYgHsU1LhC5fnoQjGg_WjhVDXbJ0liauvQI';

const GAME_TYPES = ['GLOBOS3', 'GLOBOS5EXP', 'RULETA18', 'RULETA36'];

export let options = {
  stages: [
    { duration: '2m', target: 50 },   // Ramp-up
    { duration: '5m', target: 50 },   // Stable
    { duration: '1m', target: 100 },  // Spike
    { duration: '1m', target: 50 },   // Back to normal
    { duration: '4m', target: 50 },   // Steady
    { duration: '2m', target: 0 },    // Ramp-down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% of requests under 500ms
    http_req_failed:   ['rate<0.01'], // <1% errors
  },
};

export default function () {
  const type = GAME_TYPES[Math.floor(Math.random() * GAME_TYPES.length)];
  const url  = `${BASE_URL}?gameType=${type}&limit=10&token=${TOKEN}`;

  const res = http.get(url, {
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    tags: { gameType: type },
  });

  console.log(`📥 RESPONSE → ${type}`);
  console.log(`Status: ${res.status}`);

  check(res, {
    'status 200':       (r) => r.status === 200,
    'duración < 500ms': (r) => r.timings.duration < 500,
  });

  sleep(1);
}

export function handleSummary(data) {
  return {
    'event_load.html': htmlReport(data),
  };
}