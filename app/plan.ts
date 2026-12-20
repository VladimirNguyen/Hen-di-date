export const activities = ["Xem phim", "Đi ăn", "Cà phê", "Mua sắm"];
export function today(now=Date.now()){return new Date(now+7*3600000).toISOString().slice(0,10)}
export function validTime(date:string,time:string,now=Date.now()){
  if(!/^\d{4}-\d\d-\d\d$/.test(date)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return false;
  const at=Date.parse(date+"T"+time+":00+07:00");
  return Number.isFinite(at)&&at>now&&today(at)===date
}
export function human(date:string){return date.split("-").reverse().join("/")}
