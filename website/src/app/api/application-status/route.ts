import { NextResponse } from "next/server";
import { db,requireCaptain,responseError } from "@/lib/backend.server";
export const dynamic="force-dynamic";
export async function GET(req:Request){try{const u=await requireCaptain(req);const r=await db().query("select id as \"referenceId\",full_name as \"fullName\",service_city as city,vehicle_id as \"vehicleCategory\",status,reviewer_note as notes,submitted_at as \"submittedAt\" from public.kida_captain_applications where user_id=$1",[u.id]);return NextResponse.json({ok:true,record:r.rows[0]||null},{headers:{"Cache-Control":"no-store"}});}catch(e){return responseError(e);}}
