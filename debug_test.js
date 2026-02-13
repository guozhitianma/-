console.log("=== 调试测试 ===");

// 测试1: 检查Node.js版本
console.log("1. Node.js版本:", process.version);

// 测试2: 检查网络连接
console.log("2. 测试网络连接...");
const https = require('https');

// 测试是否能解析域名
require('dns').resolve('ark.cn-beijing.volces.com', (err, addresses) => {
  if (err) {
    console.log("✗ 域名解析失败:", err.message);
    return;
  }
  
  console.log("✓ 域名解析成功:", addresses);
  
  // 测试3: 测试TCP连接
  console.log("3. 测试TCP连接...");
  const socket = require('net').createConnection(443, 'ark.cn-beijing.volces.com');
  
  socket.on('connect', () => {
    console.log("✓ TCP连接成功");
    socket.end();
    
    // 测试4: 测试HTTPS请求
    console.log("4. 测试HTTPS请求...");
    testHttpsRequest();
  });
  
  socket.on('error', (e) => {
    console.log("✗ TCP连接失败:", e.message);
  });
  
  socket.setTimeout(5000, () => {
    console.log("✗ TCP连接超时");
    socket.destroy();
  });
});

function testHttpsRequest() {
  const API_KEY = "d1ca54df-c531-47fc-8861-43c5cd2db3c8";
  
  const options = {
    hostname: 'ark.cn-beijing.volces.com',
    path: '/api/v3/responses',
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    }
  };
  
  console.log("发送请求到:", options.hostname + options.path);
  
  const req = https.request(options, (res) => {
    console.log("响应状态码:", res.statusCode);
    console.log("响应头:", res.headers);
    
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log("响应数据长度:", data.length, "bytes");
      if (data.length > 0) {
        console.log("响应内容(前200字符):", data.substring(0, 200));
        
        try {
          const json = JSON.parse(data);
          console.log("JSON解析成功");
          console.log("响应类型:", json.error ? '错误' : '成功');
        } catch (e) {
          console.log("JSON解析失败:", e.message);
        }
      }
    });
  });
  
  req.on('error', (e) => {
    console.log("请求错误:", e.message);
    console.log("错误详情:", e);
  });
  
  req.on('timeout', () => {
    console.log("请求超时");
    req.destroy();
  });
  
  // 发送一个简单的测试负载
  const payload = JSON.stringify({
    model: "doubao-seed-1-6-thinking",
    input: [{
      role: "user",
      content: [{ type: "input_text", text: "test" }]
    }]
  });
  
  req.write(payload);
  req.end();
}