console.log("=== 简单网络测试 ===");

// 测试基本的网络连接
const https = require('https');

console.log("测试连接到百度...");

const req = https.request({
  hostname: 'www.baidu.com',
  method: 'GET'
}, (res) => {
  console.log("连接成功，状态码:", res.statusCode);
  res.on('data', () => {});
  res.on('end', () => {
    console.log("测试完成 - 网络连接正常");
  });
});

req.on('error', (e) => {
  console.log("连接失败:", e.message);
});

req.end();