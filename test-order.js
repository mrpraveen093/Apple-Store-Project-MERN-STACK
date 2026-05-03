const http = require('http');
const data = JSON.stringify({
  product: 'test',
  model: 'test',
  color: 'test',
  storage: '64GB',
  quantity: 1,
  totalPrice: 1,
  timestamp: new Date().toISOString()
});

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/orders',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
};

const req = http.request(options, (res) => {
  let body = '';
  res.setEncoding('utf8');
  res.on('data', (chunk) => { body += chunk; });
  res.on('end', () => {
    console.log('STATUS', res.statusCode);
    console.log('BODY', body);
  });
});

req.on('error', (e) => {
  console.error('REQUEST ERROR', e.message);
});

req.write(data);
req.end();
