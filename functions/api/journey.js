// Cloudflare Pages Function: same-origin API, credentials never exposed to browser.
export async function onRequestPost({request,env}) {
  const headers={'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
  try {
    if (request.headers.get('Origin') !== new URL(request.url).origin) return new Response(JSON.stringify({ok:false,error:'Origin rejected'}),{status:403,headers});
    if (!env.JOURNEY_GAS_URL || !env.JOURNEY_PROXY_SECRET) throw new Error('Backend belum dikonfigurasi');
    const raw=await request.text(); if(raw.length>50000) throw new Error('Request terlalu besar');
    const data=JSON.parse(raw); const upstream=await fetch(env.JOURNEY_GAS_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,proxySecret:env.JOURNEY_PROXY_SECRET}),redirect:'follow'});
    const result=await upstream.json(); return new Response(JSON.stringify(result),{status:200,headers});
  } catch(e){return new Response(JSON.stringify({ok:false,error:'Koneksi backend gagal. Hubungi admin.'}),{status:502,headers});}
}
