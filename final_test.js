console.log("=== 最终网络测试 ===");

const https = require('https');

// 测试网络连接
console.log("测试网络连接...");

// 使用更简单的方法测试
const req = https.request({
  hostname: 'www.baidu.com',
  method: 'HEAD'
}, (res) => {
  console.log("网络连接正常");
  console.log("状态码:", res.statusCode);
});

req.on('error', (e) => {
  console.log("网络连接错误:", e.message);
});

req.end();