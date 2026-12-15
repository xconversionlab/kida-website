import { getAuth,limit,responseError,sameOrigin } from "@/lib/backend.server";
export const dynamic="force-dynamic";
export async function GET(req:Request){try{return await getAuth().handler(req);}catch(e){return responseError(e);}}
export async function POST(req:Request){try{sameOrigin(req);await limit(req,"auth",20);return await getAuth().handler(req);}catch(e){return responseError(e);}}
