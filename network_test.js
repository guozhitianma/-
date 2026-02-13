console.log("=== 网络连接测试 ===");

// 测试基本的网络连接
const https = require('https');

console.log("1. 测试百度连接（验证网络是否正常）...");

// 先测试一个已知的网站
const testReq = https.request({
  hostname: 'www.baidu.com',
  method: 'GET',
  timeout: 5000
}, (res) => {
  console.log("✓ 百度连接成功，状态码:", res.statusCode);
  
  // 测试火山方舟域名
  console.log("\n2. 测试火山方舟域名解析...");
  require('dns').lookup('ark.cn-beijing.volces.com', (err, address) => {
    if (err) {
      console.log("✗ 域名解析失败:", err.message);
      return;
    }
    console.log("✓ 域名解析成功，IP地址:", address);
    
    // 测试TCP连接
    console.log("\n3. 测试TCP连接到火山方舟...");
    const socket = require('net').createConnection(443, 'ark.cn-beijing.volces.com');
    
    socket.on('connect', () => {
      console.log("✓ TCP连接成功");
      socket.end();
      
      console.log("\n✓ 网络连接正常，问题可能在于：");
      console.log("- API密钥可能无效");
      console.log("- 账户可能未开通相应服务");
      console.log("- 防火墙或代理设置");
    });
    
    socket.on('error', (e) => {
      console.log("✗ TCP连接失败:", e.message);
    });
    
    socket.setTimeout(5000, () => {
      console.log("✗ TCP连接超时");
      socket.destroy();
    });
  });
});

testReq.on('error', (e) => {
  console.log("✗ 网络连接失败:", e.message);
  console.log("请检查网络连接和防火墙设置");
});

testReq.on('timeout', () => {
  console.log("✗ 网络连接超时");
  testReq.destroy();
});

testReq.end();