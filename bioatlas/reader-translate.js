// The downloaded model runs in this worker. Only static assets are fetched.
let pipelinePromise;
async function translator() {
  const {pipeline, env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.6/dist/transformers.min.js');
  env.allowLocalModels=false;
  env.backends.onnx.wasm.numThreads=1;
  return pipeline('translation','Xenova/opus-mt-en-vi',{
    device:'wasm',dtype:'q8',progress_callback(event){
      if(event.status==='progress' && Number.isFinite(event.progress))
        self.postMessage({progress:event.file+' · '+Math.floor(event.progress)+'%'});
    }
  });
}
self.onmessage=async({data})=>{
  try{
    pipelinePromise ||= translator();const pipe=await pipelinePromise;
    const [translation]=await pipe(data.text,{max_new_tokens:460,num_beams:2});
    self.postMessage({id:data.id,result:translation.translation_text});
  }catch{
    pipelinePromise=null;self.postMessage({id:data.id,error:'Chưa tải hoặc chạy được mô hình. Kiểm tra kết nối và dung lượng của trình duyệt, rồi thử lại.'});
  }
};
