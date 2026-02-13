console.log("=== 火山方舟 API 连接测试 ===");

// 测试网络连接
const https = require('https');
const API_KEY = "d1ca54df-c531-47fc-8861-43c5cd2db3c8";

console.log("1. 测试网络连接...");

// 先测试是否能连接到火山方舟域名
const testReq = https.request({
  hostname: 'ark.cn-beijing.volces.com',
  method: 'HEAD',
  timeout: 5000
}, (res) => {
  console.log("✓ 网络连接正常，状态码:", res.statusCode);
  
  // 测试API密钥
  console.log("\n2. 测试API密钥...");
  testApiKey();
});

testReq.on('error', (e) => {
  console.log("✗ 网络连接失败:", e.message);
  console.log("请检查:");
  console.log("- 网络连接是否正常");
  console.log("- 防火墙设置");
  console.log("- 代理设置");
});

testReq.on('timeout', () => {
  console.log("✗ 网络连接超时");
  testReq.destroy();
});

testReq.end();

function testApiKey() {
  const payload = JSON.stringify({
    model: "doubao-seed-1-6-thinking",
    input: [{
      role: "user", 
      content: [{type: "input_text", text: "test"}]
    }]
  });

  const req = https.request({
    hostname: 'ark.cn-beijing.volces.com',
    path: '/api/v3/responses',
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
      'Content-Length': payload.length
    },
    timeout: 10000
  }, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
      console.log("API响应状态码:", res.statusCode);
      if (res.statusCode === 200) {
        console.log("✓ API密钥有效");
        try {
          const result = JSON.parse(data);
          console.log("响应数据:", JSON.stringify(result, null, 2));
        } catch {
          console.log("响应内容:", data);
        }
      } else if (res.statusCode === 401) {
        console.log("✗ API密钥无效或未授权");
        console.log("请检查:");
        console.log("- API密钥是否正确");
        console.log("- 是否在火山引擎控制台开通了相应服务");
        console.log("- 账户余额或配额是否充足");
      } else {
        console.log("其他错误，响应:", data);
      }
    });
  });

  req.on('error', (e) => {
    console.log("✗ API请求失败:", e.message);
  });

  req.on('timeout', () => {
    console.log("✗ API请求超时");
    req.destroy();
  });

  req.write(payload);
  req.end();
}