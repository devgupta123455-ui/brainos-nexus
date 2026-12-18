export function GET() {
 return Response.json({ok:true,data:{service:'brainos-nexus',version:'0.1.0-preview1',mode:'demo',database:'not-connected'}},{headers:{'Cache-Control':'no-store'}});
}
