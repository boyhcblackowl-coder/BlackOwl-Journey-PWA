// Same-origin API bridge. Never log credentials or upstream response bodies.
export async function onRequestPost({request,env}) {
  const headers={'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
  const reply=(data,status=200)=>new Response(JSON.stringify(data),{status,headers});
  const fail=(code,message,status=502)=>{console.warn('JOURNEY_PROXY '+code);return reply({ok:false,error:'['+code+'] '+message},status)};
  if(request.headers.get('Origin')!==new URL(request.url).origin)return fail('GW01','Origin aplikasi tidak sesuai. Buka URL resmi JOURNEY.',403);
  if(!env.JOURNEY_GAS_URL||!env.JOURNEY_PROXY_SECRET)return fail('GW02','Konfigurasi koneksi backend belum lengkap.');
  let data;
  try {const raw=await request.text();if(raw.length>50000)return fail('GW03','Request terlalu besar.',413);data=JSON.parse(raw);if(!data||typeof data!=='object'||Array.isArray(data))return fail('GW03','Request tidak valid.',400);}
  catch{return fail('GW03','Request tidak valid.',400)}
  let upstream;
  try{upstream=await fetch(env.JOURNEY_GAS_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,proxySecret:env.JOURNEY_PROXY_SECRET}),redirect:'follow'});}
  catch{return fail('GW04','Cloudflare tidak dapat menghubungi Apps Script. Coba lagi atau hubungi admin.')}
  if(!upstream.ok)return fail('GW05','Apps Script mengembalikan HTTP '+upstream.status+'. Periksa deployment backend.');
  let result;try{result=await upstream.json()}catch{return fail('GW06','Respons Apps Script bukan JSON. Periksa URL /exec dan izin deployment.')}
  if(!result||typeof result.ok!=='boolean')return fail('GW06','Format respons Apps Script tidak sesuai.');
  return reply(result);
}
