// QueueLess demo data layer. LocalStorage is for same-browser demonstrations only.
const QL_KEY = "queuelessCityCareV1";
const DEFAULT_SETTINGS = {
  open: "09:00", close: "17:00", slotMinutes: 30, graceMinutes: 15, capacity: 12,
  departments: [
    {id:"registration",name:"Registration",floor:"Ground Floor",counter:"Counter 01",serviceMinutes:8},
    {id:"opd",name:"General OPD",floor:"First Floor",counter:"Counter 02",serviceMinutes:15},
    {id:"lab",name:"Laboratory",floor:"Ground Floor",counter:"Counter 05",serviceMinutes:12},
    {id:"pharmacy",name:"Pharmacy",floor:"Ground Floor",counter:"Counter 06",serviceMinutes:6},
    {id:"billing",name:"Billing",floor:"Ground Floor",counter:"Counter 07",serviceMinutes:7}
  ]
};
function qlToday(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;}
function qlDefault(){return {settings:DEFAULT_SETTINGS,tokens:[],seqByDate:{},currentByDept:{}};}
function qlLoad(){try{const x=JSON.parse(localStorage.getItem(QL_KEY));if(!x||!Array.isArray(x.tokens)||!x.settings)return qlDefault();return x;}catch(e){return qlDefault();}}
function qlSave(data){localStorage.setItem(QL_KEY,JSON.stringify(data));}
function qlDept(data,id){return data.settings.departments.find(d=>d.id===id);}
function qlTimeLabel(t){if(!t)return "—";const [h,m]=t.split(":").map(Number);return new Date(2000,0,1,h,m).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});}
function qlDateLabel(s){if(!s)return "—";return new Date(s+"T12:00:00").toLocaleDateString([],{day:"numeric",month:"short",year:"numeric"});}
function qlMinutes(t){const [h,m]=t.split(":").map(Number);return h*60+m;}
function qlSlots(settings){const out=[];let start=qlMinutes(settings.open),end=qlMinutes(settings.close),step=Math.max(10,Number(settings.slotMinutes)||30);for(let m=start;m+step<=end;m+=step){const a=`${String(Math.floor(m/60)).padStart(2,"0")}:${String(m%60).padStart(2,"0")}`,n=m+step,b=`${String(Math.floor(n/60)).padStart(2,"0")}:${String(n%60).padStart(2,"0")}`;out.push({value:a,label:`${qlTimeLabel(a)} – ${qlTimeLabel(b)}`,end:b});}return out;}
function qlExpire(data){const now=new Date();data.tokens.forEach(t=>{if(t.status!=="Waiting")return;const end=new Date(`${t.date}T${t.endTime}:00`);end.setMinutes(end.getMinutes()+Number(t.graceMinutes||0));if(now>end)t.status="Expired";});}
function qlNextNumber(data,date){data.seqByDate[date]=(data.seqByDate[date]||0)+1;return "Q"+String(data.seqByDate[date]).padStart(3,"0");}
function qlSlotCount(data,dept,date,start){return data.tokens.filter(t=>t.departmentId===dept&&t.date===date&&t.startTime===start&&["Waiting","Serving"].includes(t.status)).length;}
function qlEstimate(data,token){const dept=qlDept(data,token.departmentId);const ahead=data.tokens.filter(t=>t.departmentId===token.departmentId&&t.date===token.date&&t.status==="Waiting"&&t.startTime<=token.startTime&&t.createdAt<=token.createdAt).length;return Math.max(0,ahead*(dept?Number(dept.serviceMinutes):10));}
function qlStatusClass(s){return String(s||"").toLowerCase().replace(/\s+/g,"-");}
function qlEscape(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function qlSync(callback){window.addEventListener("storage",e=>{if(e.key===QL_KEY)callback();});}
