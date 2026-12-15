import { recoveryEmailConfigured } from "@/lib/reset-mail.server";
import { getAuth,limit,responseError,sameOrigin,HttpError } from "@/lib/backend.server";
export const dynamic="force-dynamic";
export async function GET(req:Request){try{return await getAuth().handler(req);}catch(e){return responseError(e);}}
export async function POST(req:Request){try{sameOrigin(req);await limit(req,"auth",20);if(new URL(req.url).pathname.endsWith("/request-password-reset")){await limit(req,"password-reset",4);if(!recoveryEmailConfigured())throw new HttpError(503,"Password recovery email is temporarily unavailable.");}return await getAuth().handler(req);}catch(e){return responseError(e);}}
