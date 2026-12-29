/* Tệp này chỉ lưu trong trình duyệt. Thử bằng hồ sơ trống và bản ghi giả. */
'use strict';
window.AIO_LOG=(()=>{
 const key='bioatlas.aio.28.study.v1',theme='bioatlas.aio.28.theme';
 const blank=()=>({rev:1,quiz:{},pract:{},done:{},notes:{},stars:{},where:null});
 const obj=x=>x&&typeof x==='object'&&!Array.isArray(x),int=Number.isSafeInteger,str=x=>typeof x==='string';
 const each=(x,fn)=>obj(x)&&Object.keys(x).every(id=>/^[a-zA-Z0-9#/-]{1,120}$/.test(id)&&!['prototype','constructor'].includes(id)&&fn(x[id],id));
 const positive=v=>int(v)&&v>0,well=s=>obj(s)&&s.rev===1&&Object.keys(s).every(k=>Object.hasOwn(blank(),k))
   &&each(s.done,positive)&&each(s.notes,str)&&each(s.stars,str)
   &&each(s.quiz,v=>Array.isArray(v)&&v.every(z=>Array.isArray(z)&&z.length===2&&positive(z[0])&&int(z[1])&&z[1]>=0&&z[1]<4))
   &&each(s.pract,v=>Array.isArray(v)&&(!v.length||v[0]?.[1]===0)&&v.every(z=>Array.isArray(z)&&z.length===4&&z.every(int)&&z[0]>0&&[0,1,7].includes(z[1])&&z[2]>=0&&z[2]<=(z[1]?2:10)&&[0,1].includes(z[3])))
   &&(s.where===null||(obj(s.where)&&Object.keys(s.where).every(f=>['url','label'].includes(f))&&str(s.where.label)&&str(s.where.url)&&/^[a-zA-Z0-9#/-]{1,120}$/.test(s.where.url)));
 let cache=blank(),msg='',error=false;
 function read(){
   try{
    const s=localStorage.getItem(key),d=s===null?blank():JSON.parse(s);
    if(!well(d))throw new Error('format');
    error=false;msg='';cache=d;
   }catch(e){
    error=true;msg='Chưa thể dùng sổ trên trình duyệt này. Bản có sẵn được giữ nguyên. Bạn vẫn có thể đọc và làm thử.';
   }
   return cache;
 }
 function change(fn){
   read();if(error)return false;
   const d=JSON.parse(JSON.stringify(cache));
   try{
    const note=fn(d);
    if(typeof note==='string'){msg=note;return false}
    if(!well(d))throw Error('format');
    const s=JSON.stringify(d);
    localStorage.setItem(key,s);
    if(localStorage.getItem(key)!==s)throw Error('race');
    cache=d;msg='';return true;
   }catch(e){msg='Chưa xác nhận lưu. Hãy giữ nội dung đang gõ và kiểm tra sổ hoặc dung lượng trình duyệt.';return false}
 }
 function setTheme(value){
  document.documentElement.dataset.ui=value==='dem'?'dem':'giay';
  try{localStorage.setItem(theme,document.documentElement.dataset.ui)}catch{}
 }
 function loadTheme(){
  try{document.documentElement.dataset.ui=localStorage.getItem(theme)==='dem'?'dem':'giay'}catch{}
 }
 read();loadTheme();
 addEventListener('storage',e=>{
  if(e.key===theme)loadTheme();
  if(e.key===key||e.key===null){read();window.dispatchEvent(new Event('aio-different'))}
 });
 return {key,theme,read,change,setTheme,get current(){return cache},get message(){return msg},get failed(){return error}};
})();
