// Cloudflare Worker لمزامنة قاعدة البيانات. اربط KV باسم KV وأضف سرّ TOKEN.
export default{async fetch(r,env){
 const H={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization,x-base,x-force,content-type','Access-Control-Allow-Methods':'GET,PUT,OPTIONS','Access-Control-Expose-Headers':'x-ts'};
 if(r.method=='OPTIONS')return new Response(null,{headers:H});
 if(r.headers.get('authorization')!=='Bearer '+env.TOKEN)return new Response('unauthorized',{status:401,headers:H});
 const ts=await env.KV.get('ts')||'0';
 if(r.method=='GET')return new Response(await env.KV.get('db','arrayBuffer'),{headers:{...H,'x-ts':ts}});
 if(r.method=='PUT'){
  if(!r.headers.get('x-force')&&ts!=='0'&&r.headers.get('x-base')!==ts)return new Response('conflict',{status:409,headers:H});
  const n=String(Date.now());await env.KV.put('db',await r.arrayBuffer());await env.KV.put('ts',n);
  return new Response('ok',{headers:{...H,'x-ts':n}})}
 return new Response('?',{status:405,headers:H})}}
