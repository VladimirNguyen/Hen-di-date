import {env} from "cloudflare:workers";
import {validTime, human, activities} from "../../plan";
function reply(state:string,status=200){return Response.json({state},{status,headers:{"Cache-Control":"no-store"}})}
async function reserve(slot:string,ms:number){
  const now=Date.now();
  const result=await env.DB!.prepare("INSERT INTO mail_limits(slot,used) VALUES (?,?) ON CONFLICT(slot) DO UPDATE SET used=excluded.used WHERE used < ?").bind(slot,now,now-ms).run();
  return result.meta.changes===1;
}
export async function POST(request:Request) {
 const url=new URL(request.url);
 if(request.headers.get("sec-fetch-site")==="cross-site" || !request.headers.get("content-type")?.startsWith("application/json") || request.headers.get("x-invite")!=="date" )return reply("invalid",403);
 const raw=await request.text();
 if(raw.length>1600)return reply("invalid",400);
 let data;
 try{data=JSON.parse(raw)}catch{return reply("invalid",400)}
 if(!data||data.website)return reply("invalid",400);

 const {date,time,choices,note}=data;
 {
   if(typeof date!=="string"||typeof time!=="string"||!validTime(date,time))return reply("past",400);
   if(!Array.isArray(choices)||choices.length<1||choices.length>4||new Set(choices).size!==choices.length||!choices.every(i=>Number.isInteger(i)&&activities[i])||typeof note!=="string"||note.length>240||/https?:|www\./i.test(note))return reply("invalid",400);
 }
 if(!env.DB||(!env.DATE_MAIL&&!env.PUBLIC_FORM_ID))return reply("config",503);
 const body:Record<string,string>= {_subject:"Có người chốt kèo đi chơi với cậu rồi!", "Kèo đã chọn":choices.map((i:number)=>activities[i]).join(" → "), "Ngày hẹn":human(date), "Giờ Việt Nam":time,"Lời nhắn":note.trim()||"Không có lời nhắn"};
 try{
   if(!(await reserve("invitation",45000)))return reply("limit",429);
   if(env.PUBLIC_FORM_ID&&/^[a-zA-Z0-9_-]{12,100}$/.test(env.PUBLIC_FORM_ID)){
      return Response.json({state:"direct",key:env.PUBLIC_FORM_ID,body},{headers:{"Cache-Control":"no-store"}});
   }
   const result=await fetch("https://formsubmit.co/ajax/"+env.DATE_MAIL,{
    method:"POST",headers:{"Accept":"application/json","Content-Type":"application/x-www-form-urlencoded",Origin:url.origin,Referer:url.origin+"/"},
    body:new URLSearchParams({...body,_captcha:"false",_template:"table",_url:url.origin+"/"}),signal:AbortSignal.timeout(15000)
   });
   const raw=await result.text();
   let info:{success?:string|boolean,message?:string};
   try{info=JSON.parse(raw)}catch{
     console.error("mail_http",result.status, result.headers.get("Content-Type")?.slice(0,35), /challenge|captcha|just a moment/i.test(raw)?"challenge":"non-json");
     return reply("failed",502);
   }
   if(result.status===429)return reply("provider-limit",503);
   if(String(info.success)!=="true")console.error("mail_response",result.status,["blocked","spam","captcha","invalid","activation","email","confirm","disabled","limit","AJAX","not allowed","origin","domain"].filter(x=>String(info.message).toLowerCase().includes(x.toLowerCase())).join(","));
   if(/activat|confirm your email|check your (inbox|email)/i.test(info.message||""))return reply("activation",202);
   if(!result.ok||String(info.success)!=="true")return reply("failed",502);
   return reply("accepted");
 }catch(e){console.error("mail_error",e instanceof Error?e.name:"unknown");return reply("failed",502)}
}
