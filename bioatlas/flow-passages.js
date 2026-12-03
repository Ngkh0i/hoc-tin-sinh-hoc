/* The English text is read from the user's open PDF, only when the panel is expanded. */
(() => {
  'use strict';
  const states=new WeakMap();
  const node=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;return el;};
  function collect(items) {
    const paragraphs=[];
    let lines=[],line='',baseline=null,previousX=null,previousEnd=null,lineStart=null,size=11;
    const finishLine=()=>{if(line.trim()){lines.push(line.trimEnd());}line='';previousEnd=null;};
    const finishParagraph=()=>{finishLine();if(lines.length){paragraphs.push(lines.join('\n'));lines=[];}};
    for(const item of items){
      if(typeof item.str!=='string')continue;
      const [,,,,x,y]=item.transform;
      const height=Math.abs(item.height)||size;
      const newRow=baseline!==null && Math.abs(y-baseline)>Math.max(2,height*.48);
      if(newRow){
        finishLine();
        const newBlock=Math.abs(y-baseline)>Math.max(height,size)*1.62 ||
          Math.abs(height-size)>2 || Math.abs(x-previousX)>Math.max(25,height*2.2) || y-baseline>height*2;
        if(newBlock || lines.length>=6)finishParagraph();
        lineStart=null;
      }
      if(!line.length)lineStart=x;
      if(previousEnd!==null && x-previousEnd>height*.14 && !/\s$/.test(line) && !/^\s/.test(item.str))line+=' ';
      line+=item.str;previousEnd=x+item.width;previousX=lineStart??x;baseline=y;size=height;
      if(item.hasEOL)finishLine();
    }
    finishParagraph();
    return paragraphs;
  }
  function draw(el,state){
    const count=state.paragraphs.length,index=state.index;
    if(!count){el.replaceChildren(node('p','Trang này không có lớp chữ. Hình và bố cục trang nằm trong bản PDF phía trên.'));return;}
    const bar=node('div','');bar.className='passage-bar';
    const previous=node('button','← Đoạn trước'),next=node('button','Đoạn sau →'),mode=node('button',state.all?'Đọc từng đoạn':'Xem hết chữ');
    const position=node('span',state.all?count+' đoạn · tr. '+state.page:'Đoạn '+(index+1)+' / '+count+' · tr. '+state.page);
    position.setAttribute('aria-live','polite');
    previous.disabled=state.all||index===0;next.disabled=state.all||index===count-1;
    const move=(step,focus)=>{state.index+=step;draw(el,state);el.querySelector(focus)?.focus({preventScroll:true});};
    previous.onclick=()=>move(-1,'[data-prev]:not(:disabled),[data-next]');
    next.onclick=()=>move(1,state.index+1===count-1?'[data-prev]':'[data-next]');
    previous.dataset.prev='';next.dataset.next='';mode.dataset.mode='';
    mode.setAttribute('aria-pressed',String(state.all));mode.onclick=()=>{state.all=!state.all;draw(el,state);el.querySelector('[data-mode]').focus({preventScroll:true});};
    bar.append(previous,position,next,mode);
    const text=node('div','');text.lang='en';text.className='passage-body';
    for(const para of state.all?state.paragraphs:[state.paragraphs[index]])text.append(node('p',para));
    el.replaceChildren(bar,text);
  }
  async function load(el,state){
    if(state.loaded||states.get(el)!==state)return;
    state.loaded=true;
    if(!state.doc){el.replaceChildren(node('p','Mở PDF của cuốn đang đọc để xem nguyên văn từng đoạn.'));return;}
    el.replaceChildren(node('p','Đang đọc lớp chữ của trang…'));
    try{
      const page=await state.doc.getPage(state.page);
      const {items}=await page.getTextContent();
      if(states.get(el)!==state)return;
      state.paragraphs=collect(items);draw(el,state);
    }catch{
      if(states.get(el)!==state)return;
      state.loaded=false;const retry=node('button','Thử đọc lớp chữ lại');retry.onclick=()=>load(el,state);
      el.replaceChildren(node('p','Chưa đọc được lớp chữ của trang này.'),retry);
    }
  }
  function show(el,doc,page,book){
    if(!el)return;
    const old=states.get(el);if(old&&old.doc===doc&&old.page===page&&old.book===book)return;
    const state={doc,page,book,loaded:false,index:0,all:old?.all||false,paragraphs:[]};
    states.set(el,state);el.replaceChildren();
    const details=el.closest('details');
    if(details)details.ontoggle=()=>{if(details.open)load(el,state);};
    if(!details||details.open)load(el,state);
  }
  window.BioPassages={show};
})();
