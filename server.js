const http=require("http");
const https=require("https");
const fs=require("fs");
const path=require("path");
const crypto=require("crypto");
const PORT=8787;
const UPLOAD_DIR=path.join(__dirname,"uploads");
if(!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR);
function send(res,code,data){res.writeHead(code,{"Content-Type":"application/json","Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"Content-Type,Authorization","Access-Control-Allow-Methods":"GET,POST,OPTIONS"});res.end(JSON.stringify(data))}
function notfound(res){res.writeHead(404,{"Access-Control-Allow-Origin":"*"});res.end("not found")}
function ok(res){res.writeHead(200,{"Access-Control-Allow-Origin":"*"});res.end("ok")}
function parse(req){return new Promise(r=>{let b="";req.on("data",d=>b+=d);req.on("end",()=>{try{r(JSON.parse(b||"{}"))}catch{r({})}})})}
function saveDataUrl(name,data){const m=data.split("base64,");if(m.length<2) return null;const raw=Buffer.from(m[1],"base64");const ext=(data.match(/^data:image\/(\w+)/)||[])[1]||"png";const id=crypto.randomBytes(8).toString("hex");const file=`${id}.${ext}`;fs.writeFileSync(path.join(UPLOAD_DIR,file),raw);return `/uploads/${file}`}
function proxyArk(payload){return new Promise((resolve,reject)=>{const apiKey="d1ca54df-c531-47fc-8861-43c5cd2db3c8";console.log("使用API密钥:", apiKey.substring(0, 8) + "...");
const opt={hostname:"ark.cn-beijing.volces.com",path:"/api/v3/responses",method:"POST",headers:{"Authorization":`Bearer ${apiKey}`,"Content-Type":"application/json"}};
console.log("发送请求到火山方舟API...");
const req=https.request(opt,res=>{console.log("收到响应，状态码:", res.statusCode);let body="";res.on("data",d=>body+=d);res.on("end",()=>{console.log("响应完成，总长度:", body.length, "bytes");try{const result=JSON.parse(body);console.log("API调用成功");resolve(result)}catch(e){console.log("JSON解析失败:", e.message);resolve({error:"bad_json",raw:body})}})});req.on("error",e=>{console.error("请求错误:", e.message);reject(e)});req.write(JSON.stringify(payload));req.end()})}
const server=http.createServer(async(req,res)=>{
 if(req.method==="OPTIONS"){ok(res);return}
 if(req.method==="GET"&&req.url.startsWith("/uploads/")){const f=path.join(UPLOAD_DIR,req.url.replace("/uploads/",""));if(fs.existsSync(f)){const s=fs.createReadStream(f);res.writeHead(200,{"Access-Control-Allow-Origin":"*"});s.pipe(res)}else notfound(res);return}
 if(req.method==="GET"&&req.url==="/health"){ok(res);return}
 if(req.method==="GET"&&req.url==="/config"){send(res,200,{ark:Boolean(process.env.ARK_API_KEY)});return}
 if(req.method==="GET"&&req.url==="/debug"){send(res,200,{ark_api_key:!!process.env.ARK_API_KEY,key_length:(process.env.ARK_API_KEY||"").length});return}
 if(req.method==="POST"&&req.url==="/upload"){const body=await parse(req);const url=saveDataUrl(body.name||"img",body.data||"");if(!url){send(res,400,{error:"invalid_data"});return}send(res,200,{url:`http://localhost:${PORT}${url}`});return}
 if(req.method==="POST"&&req.url.startsWith("/api/analyze")){const body=await parse(req);const u=new URL(req.url,"http://localhost");const mock=u.searchParams.get("mock")==="1"||process.env.ARK_MOCK==="1";const imgs=Array.isArray(body.imageUrls)?body.imageUrls:[];const content=[];imgs.forEach(u=>content.push({type:"input_image",image_url:u}));const text=`角色：社交关系顾问。要求：结合星座与图片线索给出结构化结果与简短改进建议。我的星座：${body.mine||"未选"}；TA：${body.other||"未选"}；模糊：${body.fuzzy||"未选"}。输出 JSON，含 traits, values, interests, red_flags, tips, openers, followups, improvements。`;
 content.push({type:"input_text",text});
 const payload={model:"doubao-seed-1-6-thinking",input:[{role:"user",content}]};
 console.log("API Key present:", !!(process.env.ARK_API_KEY));
 if(!(process.env.ARK_API_KEY||"").length&&mock){send(res,200,{data:{traits:["理性","体贴"],values:["独立","稳定"],interests:["摄影","咖啡"],red_flags:["讨厌催促"],tips:["从共同兴趣切入","保持真诚"],openers:["这家咖啡馆好看，推荐吗？"],followups:["一周后分享活动链接"],improvements:["减少消息频率","避免催促语气","先聊兴趣"]}});return}
 if(!(process.env.ARK_API_KEY||"").length){send(res,400,{error:"missing_api_key"});return}
 try{const resp=await proxyArk(payload);send(res,200,resp)}catch(e){console.error("API call failed:",e);send(res,500,{error:"request_failed",message:e.message})}
 return}
 notfound(res)
});
server.listen(PORT,()=>{console.log(`server http://localhost:${PORT}`)}) 
