import http from 'k6/http';
import { sleep, check } from 'k6';
// Importa htmlReport desde k6-reporter
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const URL        = 'https://rqapi-081407fafc81.herokuapp.com/api/v1/sell';
const AUTH_TOKEN = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bml0SWQiOiJjbGllbnRfMDgxIiwidXVpZCI6ImRkMWYyOGY0LThmZmUtNGNmNC1iOTk2LTRlMDkxN2QxMzgxZiIsImV4dFRva2VuIjoiZXlKaGJHY2lPaUpJVXpJMU5pSXNJblI1Y0NJNklrcFhWQ0o5LmV5SjFibWwwU1dRaU9pSmpiR2xsYm5SZk1EZ3hJaXdpZFhWcFpDSTZJalEyTm1Rd05ETmhMVEl6TTJRdE5EVTNaaTA0TURVMkxXTXlNVEU0TkRrd00yTXlaQ0lzSW1saGRDSTZNVGMxTXpFeU56ZzBOQ3dpWlhod0lqb3hOelV6TWpFME1qUTBmUS5yaVU3UkViS1VxRllSbFNHU3YzVDhHdGc3MnZxMk5yTExjMGVYUHZ4aWl3IiwiY3JlZGl0IjoiMTAwMDAiLCJjdXJyZW5jeSI6IlVTRCIsIm9wZXJhdG9ySWQiOiI2ODUzMjMzNmI1NzA1NjVjMmY0NjJmYjEiLCJ0b2tlbklkIjoiODgwMDkxMGEtOTRhZC00MDBjLTk3ODMtZDdlNDEyZTcyNjZkIiwidHlwZSI6ImFjY2VzcyIsImlhdCI6MTc1MzEyNzg0NCwiZXhwIjoxNzUzMjE0MjQ0fQ.OVNjZ_wBIhvZAr3bwLpOTB2jA44VNLVxUFT-KF4OzVM';

export let options = {
  vus: 100,
  iterations: 4000, // Ejecuta exactamente 4000 requests
  thresholds: {
    'http_req_duration': ['p(95)<500'],
    'http_req_failed':   ['rate<0.01'],
  },
  thresholds: {
    'http_req_duration': ['p(95)<500'],
    'http_req_failed':   ['rate<0.01'],
  },
};

export default function () {
  const payload = JSON.stringify(
  {
    "totalAmount": 24,
    "transactions": [
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2234",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        77
                    ]
                }
            },
            "transaction": {
                "amount": 1
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2234",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        35
                    ]
                }
            },
            "transaction": {
                "amount": 1
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2234",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        49
                    ]
                }
            },
            "transaction": {
                "amount": 1
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2234",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        72
                    ]
                }
            },
            "transaction": {
                "amount": 1
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2234",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        9,
                        31
                    ]
                }
            },
            "transaction": {
                "amount": 2
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2234",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        55,
                        86
                    ]
                }
            },
            "transaction": {
                "amount": 2
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2234",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        15,
                        74
                    ]
                }
            },
            "transaction": {
                "amount": 2
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2234",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        38,
                        48
                    ]
                }
            },
            "transaction": {
                "amount": 2
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2234",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        24,
                        67,
                        95
                    ]
                }
            },
            "transaction": {
                "amount": 3
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2234",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        7,
                        45,
                        87
                    ]
                }
            },
            "transaction": {
                "amount": 3
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2234",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        6,
                        76,
                        86
                    ]
                }
            },
            "transaction": {
                "amount": 3
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2234",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        13,
                        36,
                        62
                    ]
                }
            },
            "transaction": {
                "amount": 3
            }
        }
    ],
    "checksum": "b6b450aa14cf26784316da85a0b864f4"
}
  );

  const headers = {
    Authorization: AUTH_TOKEN,
    'Content-Type': 'application/json',
  };

  console.log('📤 Enviando POST con nuevo payload:');
  console.log(`📦 Payload: ${payload}`);

  const res = http.post(URL, payload, { headers });

  check(res, {
    '✅ status 201': (r) => r.status === 201,
    '⏱️ < 500ms':    (r) => r.timings.duration < 500,
  });

  console.log(`📥 Respuesta (${res.status}): ${res.body.substring(0, 300)}...`);

  sleep(1);
}

// Al terminar el test, genera el reporte HTML
export function handleSummary(data) {
  return {
    'sell_report_dominicana.html': htmlReport(data),
  };
}
