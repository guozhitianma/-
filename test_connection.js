console.log("=== 测试网络连接 ===");

const https = require('https');

// 测试1: 测试百度连接
console.log("1. 测试百度连接...");
https.get('https://www.baidu.com', (res) => {
  console.log("✓ 百度连接成功，状态码:", res.statusCode);
  
  // 测试2: 测试火山方舟连接
  console.log("\n2. 测试火山方舟连接...");
  const req = https.request({
    hostname: 'ark.cn-beijing.volces.com',
    method: 'GET',
    timeout: 5000
  }, (res2) => {
    console.log("✓ 火山方舟连接成功，状态码:", res2.statusCode);
    console.log("\n✓ 网络连接正常！");
  });
  
  req.on('error', (e) => {
    console.log("✗ 火山方舟连接失败:", e.message);
  });
  
  req.on('timeout', () => {
    console.log("✗ 火山方舟连接超时");
    req.destroy();
  });
  
  req.end();
  
}).on('error', (e) => {
  console.log("✗ 百度连接失败:", e.message);
  console.log("请检查网络连接");
});