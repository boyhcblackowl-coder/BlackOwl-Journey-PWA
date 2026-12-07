import { onRequestPost } from "./functions/api/journey.js";

const headers = {"Content-Type":"application/json","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
function json(error,status,extra={}) {
  return new Response(JSON.stringify({ok:false,error}),{status,headers:{...headers,...extra}});
}
export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path === "/api/journey") {
      if (request.method !== "POST") return json("Method not allowed",405,{Allow:"POST"});
      return onRequestPost({request,env});
    }
    if (path === "/api" || path.startsWith("/api/")) return json("Not found",404);
    return env.ASSETS.fetch(request);
  }
};
