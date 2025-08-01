import http from 'k6/http';
import { sleep, check } from 'k6';
// Importa htmlReport desde k6-reporter
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const URL        = 'https://rqapi-081407fafc81.herokuapp.com/api/v1/sell';
const AUTH_TOKEN = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bml0SWQiOiJjbGllbnRfMDgxIiwidXVpZCI6ImRkMWYyOGY0LThmZmUtNGNmNC1iOTk2LTRlMDkxN2QxMzgxZiIsImV4dFRva2VuIjoiZXlKaGJHY2lPaUpJVXpJMU5pSXNJblI1Y0NJNklrcFhWQ0o5LmV5SjFibWwwU1dRaU9pSmpiR2xsYm5SZk1EZ3hJaXdpZFhWcFpDSTZJalEyTm1Rd05ETmhMVEl6TTJRdE5EVTNaaTA0TURVMkxXTXlNVEU0TkRrd00yTXlaQ0lzSW1saGRDSTZNVGMxTXpFeU56ZzBOQ3dpWlhod0lqb3hOelV6TWpFME1qUTBmUS5yaVU3UkViS1VxRllSbFNHU3YzVDhHdGc3MnZxMk5yTExjMGVYUHZ4aWl3IiwiY3JlZGl0IjoiMTAwMDAiLCJjdXJyZW5jeSI6IlVTRCIsIm9wZXJhdG9ySWQiOiI2ODUzMjMzNmI1NzA1NjVjMmY0NjJmYjEiLCJ0b2tlbklkIjoiODgwMDkxMGEtOTRhZC00MDBjLTk3ODMtZDdlNDEyZTcyNjZkIiwidHlwZSI6ImFjY2VzcyIsImlhdCI6MTc1MzEyNzg0NCwiZXhwIjoxNzUzMjE0MjQ0fQ.OVNjZ_wBIhvZAr3bwLpOTB2jA44VNLVxUFT-KF4OzVM';

export let options = {
  stages: [
    // Ramp-up inicial
    { duration: '2m', target: 50 },
    // Periodo estable
    { duration: '5m', target: 50 },
    // Pico inesperado: sube a 100 usuarios durante 1 minuto
    { duration: '1m', target: 100 },
    // Vuelta a la estabilidad en 50 VUs
    { duration: '1m', target: 50 },
    // Se mantienen 50 VUs
    { duration: '4m', target: 50 },
    // Ramp-down final
    { duration: '2m', target: 0 },
  ],
};

export default function () {
  const payload = JSON.stringify(
   {
    "totalAmount": 21,
    "transactions": [
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2134",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        91
                    ]
                }
            },
            "transaction": {
                "amount": 1
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2134",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        21
                    ]
                }
            },
            "transaction": {
                "amount": 1
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2134",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        78
                    ]
                }
            },
            "transaction": {
                "amount": 1
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2134",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        10
                    ]
                }
            },
            "transaction": {
                "amount": 1
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2134",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        31,
                        46
                    ]
                }
            },
            "transaction": {
                "amount": 2
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2134",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        54,
                        64
                    ]
                }
            },
            "transaction": {
                "amount": 2
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2134",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        35,
                        59
                    ]
                }
            },
            "transaction": {
                "amount": 2
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2134",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        58,
                        93
                    ]
                }
            },
            "transaction": {
                "amount": 2
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2134",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        10,
                        60,
                        83
                    ]
                }
            },
            "transaction": {
                "amount": 3
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2134",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        29,
                        50,
                        56
                    ]
                }
            },
            "transaction": {
                "amount": 3
            }
        },
        {
            "game": {
                "id": "orchestrator_3A85C_globos5exp_07212025_2134",
                "details": {
                    "type": "GLOBOS5EXP",
                    "numbers": [
                        10,
                        26,
                        75
                    ]
                }
            },
            "transaction": {
                "amount": 3
            }
        }
    ],
    "checksum": "a721866d21366670dc362433c2b68a64"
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
    'sell_report.html': htmlReport(data),
  };
}
