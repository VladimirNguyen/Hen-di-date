"use client";
import {useState, useRef, useEffect} from "react";
import {Volume2,VolumeX,Check,CalendarDays,Clock3,Copy} from "lucide-react";
import {Cat,Letter,Heart,Sky,Item} from "./art";
import {today,human,activities,validTime} from "./plan";

const quips=["Cậu chọn kèo, tớ lo phần còn lại!","Ơ, nút này biết chạy nè…","Mèo đã thấy và hơi tổn thương.","Bấm nữa là mèo mách mẹ đó!","Thôi được, tớ mời thêm trà sữa!"];
export default function Home(){
 const [step,move]=useState(0),[tries,tease]=useState(0),[sound,toggle]=useState(true);
 const [choices,choose]=useState<number[]>([]),[date,pick]=useState(""),[time,hour]=useState(""),[note,write]=useState("");
 const [error,report]=useState(""),[busy,wait]=useState(false),[copied,copy]=useState(false);
 const pending=useRef(false);
 const [receipt,setReceipt]=useState("");
 const audio=useRef<AudioContext|null>(null), last=useRef(0), title=useRef<HTMLHeadingElement>(null);
 const [min,setMin]=useState("");
 useEffect(()=>{setMin(today());if(step)title.current?.focus({preventScroll:true});window.scrollTo(0,0)},[step]);
 function beep(notes:number[],force=false){
  if(!sound&&!force || !window.AudioContext)return;
  try{
   const a=audio.current??(audio.current=new AudioContext());void a.resume().catch(()=>{});
   notes.forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.095;o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.22);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.23)})
  }catch{}
 }
 function go(i:number){report("");copy(false);move(i);beep(i===4?[523,659,784,1046]:[659,880])}
 function dodge(){
  if(Date.now()-last.current<320)return;
  last.current=Date.now();tease(t=>1+t%4);beep([380,240]);
 }
 function change(i:number){choose(a=>a.includes(i)?a.filter(v=>v!==i):[...a,i]);beep([523+i*74])}
 const line=choices.map(i=>activities[i]).join("  →  ");
 const summary="Hẹn cậu lúc "+time+" ngày "+human(date)+" (giờ Việt Nam) nhé!\n"+line+(note.trim()?"\n"+note.trim():"");
 async function send(){
  if(pending.current)return;
  if(!validTime(date,time)){report("Giờ này qua mất rồi. Cậu chọn lại giờ nha!");return}
  pending.current=true;
  wait(true);report("");
  try{
   const r=await fetch("/api/hen",{method:"POST",headers:{"Content-Type":"application/json","x-invite":"date"},body:JSON.stringify({date,time,note,choices}),signal:AbortSignal.timeout(21000)});
   const packet=await r.json() as {state:string,code?:string,key?:string,body?:Record<string,string>};
   let state=packet.state;
   if(state==="direct"&&packet.key&&packet.body){
    const result=await fetch("https://formsubmit.co/ajax/"+packet.key,{
      method:"POST",headers:{Accept:"application/json"},
      body:new URLSearchParams({...packet.body,_url:location.origin+"/",_template:"table",_captcha:"false"}),signal:AbortSignal.timeout(18000)
    });
    if(result.status===429){
     report("Dịch vụ email đang giới hạn lượt gửi. Cậu thử lại sau hoặc sao chép lịch nhắn tớ nhé.");
     return;
    }
    const info=await result.json() as {message?:string,success?:boolean|string};
    state=/activat|confirm your email/i.test(info.message||"")?"activation":
     result.ok&&String(info.success)==="true"?"accepted":"failed";
   }
   if(state==="accepted"){setReceipt(packet.code||"");go(4)}
   else if(state==="activation") report("Hộp thư của tớ còn chờ kích hoạt. Cậu sao chép lịch rồi nhắn tớ nhé!");
   else if(state==="provider-limit")report("Dịch vụ email đang giới hạn lượt gửi. Cậu sao chép lịch rồi nhắn tớ nha.");
   else if(state==="limit") report("Có nhiều lượt gửi trong phút vừa rồi. Cậu giữ trang này và thử lại sau một phút nha.");
   else if(state==="past")report("Giờ hẹn đã qua. Cậu sửa lịch nhé!");
   else if(state==="invalid")report("Cậu kiểm tra lại lịch và bỏ đường link trong lời nhắn nhé.");
   else report("Chưa xác nhận được việc gửi email. Cậu thử lại hoặc sao chép lịch rồi nhắn tớ nha.");
  }catch{report("Chưa nhận được phản hồi. Cậu sao chép lịch rồi nhắn tớ nha.")}
  finally{pending.current=false;wait(false)}
 }
 async function save(){try{await navigator.clipboard.writeText(summary);copy(true)}catch{window.prompt("Sao chép lịch hẹn",summary)}}
 const h=(s:string)=><h1 tabIndex={-1} ref={title}>{s}</h1>;
 return <main>
  <Sky/>
  <section className={'window step'+step}>
   <header><Letter/><span>thu-moi.exe</span><button className="sound" title={sound?"Tắt âm thanh":"Bật âm thanh"} aria-label={sound?"Tắt âm thanh":"Bật âm thanh"} aria-pressed={sound} onClick={()=>{toggle(!sound);if(!sound)beep([660,880],true)}}>{sound?<Volume2/>:<VolumeX/>}</button></header>
   <div className="inside" key={step}>
   {step===0&&<>
    <Cat mood={tries?1:0}/>
    {h("Đi chơi với tớ nhé?")}
    <p className="lead" aria-live="polite">{quips[tries]}</p>
    <div className={'invite tries'+tries}>
     <button className="primary" onClick={()=>go(1)}>Đi chứ! <Heart/></button>
     <button className="no" onPointerEnter={e=>{if(e.pointerType==="mouse")dodge()}} onClick={dodge}>Hông</button>
    </div>
   </>}
   {step>0&&step<4&&<div className="progress" aria-label={'Bước '+step+' trên 3'}>{[1,2,3].map(i=><Heart className={i<=step?"lit":""} key={i}/>)}</div>}
   {step===1&&<>
    {h("Mình đi đâu nè?")}<p>Chọn một hoặc nhiều kèo theo thứ tự cậu thích.</p>
    <div className="grid">{activities.map((a,i)=><button key={a} aria-pressed={choices.includes(i)} onClick={()=>change(i)}><Item id={i}/>{a}{choices.includes(i)&&<b>{choices.indexOf(i)+1}</b>}</button>)}</div>
    <div className="actions"><button onClick={()=>{tease(0);go(0)}}>Quay lại</button><button className="primary" disabled={!choices.length} onClick={()=>go(2)}>Chọn giờ hẹn</button></div>
   </>}
   {step===2&&<>
    {h("Khi nào cậu rảnh?")}<p>Chọn ngày và giờ theo giờ Việt Nam nha.</p>
    <form onSubmit={e=>{e.preventDefault();if(!validTime(date,time)){report("Mình chưa có cỗ máy thời gian. Chọn giờ sắp tới nha!");return}if(/https?:|www\./i.test(note)){report("Lời nhắn đừng kèm đường link nhé.");return}go(3)}}>
    <div className="fields"><label><span><CalendarDays/>Ngày hẹn</span><input type="date" required min={min} value={date} onChange={e=>{pick(e.target.value);report("")}}/></label>
    <label><span><Clock3/>Giờ hẹn</span><input type="time" required value={time} onChange={e=>{hour(e.target.value);report("")}}/></label></div>
    <label>Lời nhắn (tuỳ thích)<textarea rows={2} maxLength={240} value={note} placeholder="Ví dụ như… tớ muốn ăn lẩu!" onChange={e=>{write(e.target.value);report("")}}/></label>
    {error&&<p role="alert">{error}</p>}
    <div className="actions"><button type="button" onClick={()=>go(1)}>Quay lại</button><button className="primary">Xem lại lịch</button></div></form>
   </>}
   {step>=3&&<>
    {step===4&&<Cat mood={2}/>}
    {h(step===3?"Chốt kèo này nhé?":"Hẹn gặp cậu nha!")}
    {step===4&&<p>Dịch vụ email đã nhận lịch{receipt && <strong> #{receipt}</strong>}. Tớ đi chọn đồ đây!</p>}
    <div className="ticket"><strong>{line}</strong><div>{time} · {human(date)} (giờ Việt Nam)</div>{note.trim()&&<p>{note.trim()}</p>}</div>
    {step===3&&<>
     <p className="notice">Khi cậu bấm gửi, FormSubmit sẽ chuyển lịch và lời nhắn vào email của tớ, rồi lưu bản gửi trong 30 ngày.</p>
     {error&&<p role="alert">{error}</p>}
     <div className="actions"><button disabled={busy} onClick={()=>go(2)}>Sửa lịch</button><button className="primary" disabled={busy} onClick={send}>{busy?"Đang gửi…":"Gửi lịch hẹn"}<Heart/></button></div>
    </>}
    <button className={step===3?"link":"primary"} onClick={save}>{copied?<Check/>:<Copy/>}{copied?"Đã sao chép":"Sao chép lịch"}</button>
    {step===4&&<div><button className="link" onClick={()=>{setReceipt("");choose([]);pick("");hour("");write("");go(1)}}>Gửi lịch khác</button></div>}
   </>}
   </div>
  </section>
 </main>
}
