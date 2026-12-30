const TO='1970114686@qq.com',FROM='web@tuofuxcl.com';
export default{async fetch(req,env){
  const url=new URL(req.url);
  if(url.pathname!=='/api/inquiry') return env.ASSETS.fetch(req);
  const reply=(ok,status=200)=>Response.json({ok},{status});
  if(req.method!=='POST'||req.headers.get('origin')!==url.origin) return reply(false,403);
  try{
    const f=await req.formData(),v=k=>String(f.get(k)||'').trim().slice(0,1000);
    if(v('website')) return reply(true);
    if(!v('材料牌号')||!v('联系方式')) return reply(false,400);
    await env.MAIL.send({from:FROM,to:TO,subject:'网站询价',text:['称呼','联系方式','材料牌号','数量','用途要求'].map(k=>`${k}：${v(k)}`).join('\n')});
    return reply(true);
  }catch(e){console.log(e.code,e.message);return reply(false,500)}
}};
