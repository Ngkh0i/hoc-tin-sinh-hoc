(() => {
  'use strict';
  const support = document.getElementById('foundation');
  const dialog = document.getElementById('foundation-panel');
  const frame = dialog.querySelector('iframe');
  const open = support.querySelector('button');
  const close = dialog.querySelector('button');
  const topics = {
    strand:'Đọc chiều mạch và tọa độ gene như thế nào?',
    transcript:'Phần nào của bản phiên mã được dịch mã?',
    splicing:'Vì sao cùng một gene có nhiều bản phiên mã?',
    bcl2l1:'Ba bản RNA của BCL2L1 mã hóa mấy dạng protein?',
    sample:'Từ mẫu sinh học đến tệp dữ liệu có những gì?',
    genome:'Cách tổ chức hệ gene có gì khác giữa các hệ sống?',
    replicate:'Có bao nhiêu mẫu độc lập trong bảng?',
    phred:'Điểm Phred cho biết xác suất sai ra sao?',
    normalization:'Khi nào cần chuẩn hóa số đếm?',
    fdr:'Mức thay đổi và FDR trả lời hai câu hỏi nào?',
    files:'Một tệp bốn dòng có thể chỉ chứa ba mẫu?',
    accession:'Làm sao nhận ra đúng bản ghi và phiên bản?',
    script:'Làm thế nào để chạy lại và kiểm tra một thao tác?'
  };
  // Each boundary refers to pages in the learner's PDF edition.
  const reading = {
    hb:[
      [1,'files'],[54,'sample'],[66,'strand'],[71,'genome'],[73,'transcript'],[76,'splicing'],[78,'genome'],
      [80,'files'],[215,'script'],[241,'replicate'],[268,'accession'],[367,'phred'],[391,'strand'],
      [417,'accession'],[528,'script'],[558,'sample'],[616,'phred'],[657,'script'],[667,'strand'],
      [705,'accession'],[743,'strand'],[838,'genome'],[921,'bcl2l1'],[924,'normalization'],[965,'replicate'],
      [1007,'genome'],[1114,'files']
    ],
    sh:[[1,'script']],
    rna:[[1,'transcript'],[15,'splicing'],[16,'bcl2l1'],[17,'replicate'],[19,'transcript'],[23,'sample'],[24,'normalization'],[34,'replicate'],[42,'fdr'],[50,'files'],[57,'accession'],[68,'splicing'],[74,'normalization'],[88,'fdr'],[110,'replicate']],
    case:[[1,'genome']]
  };
  window.showFoundation = function(book,page,title) {
    const id=reading[book].filter(([start])=>start<=page).at(-1)[1];
    open.textContent=topics[id]+' →';
    open.dataset.topic=id;
    close.textContent='← Về '+title+' · tr. '+page;
  };
  open.onclick=()=>{
    const url='kien-thuc-nen.html#'+open.dataset.topic;
    if(typeof dialog.showModal!=='function') { window.open(url,'_blank','noopener');return; }
    frame.src=url;
    dialog.showModal();
  };
  close.onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{
    frame.removeAttribute('src');
    open.focus({preventScroll:true});
  });
  window.addEventListener('message',event=>{
    if(event.origin===location.origin && event.source===frame.contentWindow && event.data==='close-foundation') dialog.close();
  });
})();
