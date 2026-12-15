import "server-only";
import nodemailer from "nodemailer";

function smtpCredentials(){
 const user=process.env.SMTP_USER?.trim();
 const password=process.env.SMTP_APP_PASSWORD?.replace(/\s/g,"");
 return user&&password?{user,pass:password}:null;
}
export function recoveryEmailConfigured(){return Boolean(smtpCredentials()||(process.env.RESEND_API_KEY?.trim()&&process.env.KIDA_RESET_EMAIL_FROM?.trim()));}
export async function sendResetEmail(to:string,url:string){
 const link=new URL(url);
 if(link.protocol!=="https:")throw new Error("Insecure recovery link");
 const subject="Reset your Kida password / पासवर्ड बदला";
 const text=["A password reset was requested for your Kida account. Open the secure link below within 30 minutes. If you did not request this, ignore this email.","किडा पासवर्ड बदलण्यासाठी ३० मिनिटांच्या आत ही लिंक उघडा. तुम्ही विनंती केली नसल्यास या ईमेलकडे दुर्लक्ष करा.","किडा पासवर्ड बदलने के लिए 30 मिनट के अंदर लिंक खोलें। अगर आपने अनुरोध नहीं किया है, तो इस ईमेल को अनदेखा करें।",url,"Kida will never ask for your password or OTP. Customer support: +91 9588618904."].join("\n\n");
 const smtp=smtpCredentials();
 if(smtp){
   const transport=nodemailer.createTransport({host:"smtp.gmail.com",port:465,secure:true,auth:smtp,connectionTimeout:8000,greetingTimeout:8000,socketTimeout:15000,tls:{minVersion:"TLSv1.2"}});
   try{const info=await transport.sendMail({from:{name:"KIDA CABS",address:smtp.user},to,subject,text});if(!info.accepted.length)throw new Error("Email rejected");}finally{transport.close();}
   return;
 }
 const key=process.env.RESEND_API_KEY?.trim(),from=process.env.KIDA_RESET_EMAIL_FROM?.trim();
 if(!key||!from)throw new Error("Email delivery unavailable");
 const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:"Bearer "+key,"Content-Type":"application/json"},body:JSON.stringify({from,to:[to],subject,text}),signal:AbortSignal.timeout(12000)});
 if(!response.ok)throw new Error("Email delivery unavailable");
}
