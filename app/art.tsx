const ink="#502c49",rose="#ff6296";
export function Heart({className=""}:{className?:string}){
 return <svg aria-hidden="true" className={className} viewBox="0 0 13 11" shapeRendering="crispEdges"><path fill="currentColor" d="M2 0H5V1H6V2H7V1H8V0H11V1H12V2H13V5H12V6H11V7H10V8H9V9H8V10H7V11H6V10H5V9H4V8H3V7H2V6H1V5H0V2H1V1H2Z"/><path fill="white" opacity=".81" d="M2 2H4V3H3V4H2Z"/></svg>
}
export function Letter(){
 return <svg width="32" viewBox="0 0 22 17" aria-hidden="true" shapeRendering="crispEdges">
 <path fill="#fff9e7" stroke={ink} strokeWidth="1.5" d="M1 2H21V15H1Z"/><path fill="#ffd8dc" stroke={ink} d="M1 2L11 10L21 2M1 15L8 8M21 15L14 8"/>
 <path fill="#ff417b" stroke={ink} d="M7 6H10V7H12V6H15V10H14V11H13V12H12V13H10V12H9V11H8V10H7Z"/>
 </svg>
}
function Spark({x,y,s=1}:{x:number,y:number,s?:number}){
 return <g transform={'translate('+x+' '+y+') scale('+s+')'}><path fill="#ffce55" stroke="#a75447" strokeWidth="1" d="M3 0H4V2H5V3H7V4H5V5H4V7H3V5H2V4H0V3H2V2H3Z"/></g>
}
export function Cat({mood=0}:{mood?:number}){
 return <svg className="cat" viewBox="0 0 94 60" role="img" aria-label="Mèo trắng má hồng ôm trái tim" shapeRendering="crispEdges">
 <path fill="#f3d7dc" d="M20 54H27V53H70V54H77V57H70V58H26V57H20Z"/>
 <g className="bob">
 <g stroke={ink} strokeWidth="2" fill="#fffefa">
 <path d="M60 46H67V43H70V38H72V36H77V38H79V44H77V48H74V51H70V53H59Z"/>
 <path d="M30 35H62V39H65V43H67V51H65V54H55V52H39V54H28V52H26V44H28V39H30Z"/>
 <path d="M24 16V8H26V5H30V6H33V8H36V10H40V9H52V10H56V8H59V6H62V5H66V8H68V16H70V20H72V31H70V35H67V37H63V39H57V40H35V39H29V37H25V35H22V31H20V20H22V16Z"/>
 </g>
 <path fill="#ffabb7" d="M27 15V9H30V10H32V12H34V13H30V15ZM65 15V9H62V10H60V12H58V13H62V15Z"/>
 <path fill="#f9e9e5" d="M21 28H23V31H25V33H28V35H34V37H58V35H64V33H67V31H69V28H71V31H69V34H66V36H62V38H30V36H26V34H23V31H21Z"/>
 <g fill={ink}><path d="M16 25H21V26.5H16ZM16 31H18V30H22V31.5H19V32.5H16ZM71 25H76V26.5H71ZM70 30H74V31H76V32.5H73V31.5H70Z"/>
 {mood===2?<path d="M31 24V22H33V20H37V22H39V24H37V23H33V24ZM53 24V22H55V20H59V22H61V24H59V23H55V24Z"/>:
 <g className="eyes">{[32,54].map(x=><g key={x} transform={'translate('+x+' 20)'}><path d="M1 0H5V1H6V6H5V7H1V6H0V1H1Z"/><path fill="white" d="M1 1H3V3H1ZM4 4H5V5H4Z"/>{mood===1&&<path fill="#8edafd" d="M0 6H5V9H4V11H2V10H1V8H0Z"/>}</g>)}</g>}
 {mood===1?<path d="M43 29V27H45V26H47V27H49V29H47V28H45V29Z"/>:<path d="M41 26H43V28H45V26H47V28H49V26H51V29H50V30H47V29H45V30H42V29H41Z"/>}
 </g>
 <path fill="#ff9ca9" d="M26 28H33V29H34V31H26V30H25V29H26ZM59 28H66V29H67V31H58V29H59Z"/>
 <path fill="#ff6382" d="M27 29H28V31H27ZM30 29H31V31H30ZM61 29H62V31H61ZM64 29H65V31H64Z"/>
 <g className="pulse">
 <path fill={rose} stroke={ink} strokeWidth="2" d="M34 38H36V35H39V34H43V36H45V38H47V36H49V34H53V35H56V38H58V44H56V46H54V48H52V50H50V52H48V54H44V52H42V50H40V48H38V46H36V44H34Z"/>
 <path fill="#e93b76" d="M37 43H40V45H42V47H44V49H48V47H50V45H52V43H55V45H53V47H51V49H49V51H47V53H45V51H43V49H41V47H39V45H37Z"/>
 <path fill="#ffc4d5" d="M37 38H39V36H42V38H40V40H37Z"/>
 </g>
 <path fill="#fffefa" stroke={ink} strokeWidth="1.8" d="M30 40H32V38H36V39H38V44H36V46H32V45H30ZM62 40H60V38H56V39H54V44H56V46H60V45H62Z"/>
 </g>
 <g className="glint"><Spark x={7} y={35}/><Spark x={78} y={9} s={1.13}/><Spark x={12} y={5} s={.62}/></g>
 <g fill="#ff669a" stroke="#ae4068" strokeWidth=".85"><path d="M5 17H8V18H10V17H13V21H12V22H11V23H10V24H8V23H7V22H6V21H5Z"/><path d="M82 26H84V27H86V26H88V29H87V30H86V31H84V30H83V29H82Z"/></g>
 <path fill="#fa8aac" d="M43 2H45V3H47V2H49V5H48V6H47V7H45V6H44V5H43Z"/>
 </svg>
}
export function Sky(){
 return <div className="sky" aria-hidden="true">
 <svg className="clouds" preserveAspectRatio="none" viewBox="0 0 160 48" shapeRendering="crispEdges">
 <defs><path id="cloud" d="M0 8H5V10H9V14H12V17H18V16H25V18H30V21H33V25H36V29H40V28H45V26H51V28H55V30H58V34H62V36H68V35H73V32H77V31H84V33H90V36H98V33H102V30H108V28H115V29H119V25H121V21H125V19H130V18H137V20H142V16H145V12H149V9H153V7H160V65H0Z"/></defs>
 <use href="#cloud" y="-1" fill="#fff5f8"/><use href="#cloud" fill="#ffe2f0"/><use href="#cloud" transform="translate(160 7) scale(-1 1)" fill="#fffbf7"/><use href="#cloud" transform="translate(160 9) scale(-1 1)" fill="#fff5fa"/>
 </svg>
 {[['12','19',30],['81','13',21],['87','66',40],['17','75',22],['7','50',16],['92','34',15],['35','9',14],['69','85',16]].map(([x,y,w],i)=><span className="floater" key={i} style={{left:x+'%',top:y+'%',width:w,animationDelay:-i*.73+'s'}}><Heart/></span>)}
 {[[6,30],[20,44],[72,10],[83,50],[95,22],[10,68],[26,85],[63,90],[49,7],[77,78],[28,16],[4,10],[94,73],[16,10],[90,54],[8,83],[59,12],[87,20]].map(([x,y],i)=><i style={{left:x+'%',top:y+'%',animationDelay:-i*.8+'s'}} key={i}/>)}
 </div>
}
export function Item({id}:{id:number}){
 const drawings=[
 <g key="film"><path fill="#fff6dd" d="M4 10V7H6V5H9V3H13V5H15V3H19V6H21V12H4Z"/><path fill="#ffd451" stroke="none" d="M7 7H10V10H7ZM13 6H16V8H13ZM17 8H20V11H17Z"/><path fill="#ff5f84" d="M3 10H21L19 22H5Z"/><path stroke="#fff5dc" strokeWidth="3" d="M8 11L9 21M16 11L15 21"/></g>,
 <g key="food"><path fill="#ffc788" d="M3 11V8H5V6H8V4H16V6H19V8H21V11Z"/><path fill="#ffaf56" d="M3 17H21V20H19V21H5V20H3Z"/><path fill="#b96c55" d="M2 14H22V17H2Z"/><path fill="#9bdb76" d="M2 11H22V14H15L12 16L9 14H2Z"/><path stroke="#fff" d="M8 8H10M13 7H15"/></g>,
 <g key="coffee"><path fill="none" d="M9 6V4H8V2M15 6V4H14V2M18 10H22V15H20V16H17"/><path fill="#ffc1cf" d="M3 8H18V17H16V20H6V18H3Z"/><path stroke="#ee407f" strokeWidth="2" d="M8 12V14H10V16H11V14H13V12"/><path d="M2 21H21"/></g>,
 <g key="bag"><path fill="none" d="M8 10V5H10V3H14V5H16V10"/><path fill="#c4abff" d="M5 8H19V13H20V18H21V22H3V18H4V13H5Z"/><path fill="#ffe9ad" d="M9 13H11V14H13V13H15V16H14V17H13V18H11V17H10V16H9Z"/></g>];
 return <svg width="49" height="49" viewBox="0 0 24 24" stroke={ink} strokeWidth="1.4" shapeRendering="crispEdges" aria-hidden="true">{drawings[id]}</svg>
}
