// 直接测试API密钥
const https = require('https');

const API_KEY = "d1ca54df-c531-47fc-8861-43c5cd2db3c8";
console.log("Testing API Key:", API_KEY.substring(0, 8) + "...");

// 创建一个简单的测试请求
const testPayload = {
  model: "doubao-seed-1-6-thinking",
  input: [{
    role: "user",
    content: [{
      type: "input_text",
      text: "测试连接"
    }]
  }]
};

const options = {
  hostname: 'ark.cn-beijing.volces.com',
  path: '/api/v3/responses',
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${API_KEY}`,
    'Content-Type': 'application/json',
    'Content-Length': JSON.stringify(testPayload).length
  }
};

console.log("Making test request to 火山方舟 API...");

const req = https.request(options, (res) => {
  console.log('Status Code:', res.statusCode);
  console.log('Headers:', res.headers);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Response:', data);
    try {
      const json = JSON.parse(data);
      console.log('Parsed JSON:', json);
    } catch (e) {
      console.log('Raw response (not JSON):', data);
    }
  });
});

req.on('error', (e) => {
  console.error('Request error:', e.message);
  console.error('Error details:', e);
});

req.write(JSON.stringify(testPayload));
req.end();