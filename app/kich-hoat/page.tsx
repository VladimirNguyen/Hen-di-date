"use client";
import {useState} from "react";
import {Sky,Letter} from "../art";
export default function Activate(){
 const [address,edit]=useState("");
 const [working,send]=useState(false);
 return <main><Sky/><section className="window"><header><Letter/> Nhận lịch qua email</header>
 <div className="inside">
 <h1>Kích hoạt hộp thư</h1>
 <p>Chỉ người tạo lời mời cần làm bước này. Biểu mẫu gửi địa chỉ trực tiếp đến FormSubmit.</p>
 <form method="POST" onSubmit={e=>{
   const f=e.currentTarget;
   f.action="https://formsubmit.co/"+encodeURIComponent(address.trim()).replace("%40","@");
   (f.elements.namedItem("_url") as HTMLInputElement).value=location.origin+"/";
   send(true);
   window.setTimeout(()=>send(false),6000);
 }}>
 <label style={{marginTop:20}}>Email nhận lịch<input type="email" autoComplete="email" placeholder="Nhập địa chỉ Gmail của bạn" required value={address} onChange={e=>edit(e.target.value)}/></label>
 <input type="hidden" name="_url" defaultValue=""/>
 <input type="hidden" name="_subject" value="Kích hoạt thư mời đi chơi"/>
 <input type="hidden" name="message" value="Kiểm tra hộp thư nhận lịch. Đây chưa phải một lịch hẹn."/>
 <button className="primary" disabled={working} style={{marginTop:20}}>{working?"Đang gửi…":"Gửi yêu cầu kích hoạt"}</button>
 </form>
 <p className="notice" style={{marginTop:22}}>Mở thư FormSubmit trong Gmail, bấm <b>Activate Form</b> rồi lấy mã biểu mẫu công khai dùng thay địa chỉ email.</p>
 <p><a href="/">Xem thư mời</a></p>
 </div></section></main>
}
