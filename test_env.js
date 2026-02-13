console.log('Testing environment variables:');
console.log('ARK_API_KEY exists:', !!process.env.ARK_API_KEY);
console.log('ARK_API_KEY length:', (process.env.ARK_API_KEY || '').length);
console.log('ARK_API_KEY value:', process.env.ARK_API_KEY ? process.env.ARK_API_KEY.substring(0, 8) + '...' : 'undefined');

// Test if we can make a simple HTTP request
const https = require('https');

const options = {
  hostname: 'ark.cn-beijing.volces.com',
  path: '/api/v3/responses',
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${process.env.ARK_API_KEY || ''}`,
    'Content-Type': 'application/json'
  }
};

console.log('\nTesting API connection...');
const req = https.request(options, (res) => {
  console.log('Status Code:', res.statusCode);
  res.on('data', (d) => {
    console.log('Response:', d.toString());
  });
});

req.on('error', (e) => {
  console.error('Request error:', e.message);
});

req.end();