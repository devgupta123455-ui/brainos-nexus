import { workforce } from '../../lib/server/workforce';
export function GET(request: Request) {
 const result = workforce(new URL(request.url).searchParams.get('scope'));
 return Response.json(result,{status:result.ok?200:400,headers:{'Cache-Control':'no-store'}});
}
