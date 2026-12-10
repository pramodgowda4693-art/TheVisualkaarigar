const http=require('http'),fs=require('fs'),path=require('path');
const {createGzip,constants}=require('node:zlib');
const directory=path.resolve(process.env.TVK_PREVIEW_EXPORT || path.resolve(__dirname,'../out'));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.avif':'image/avif','.woff2':'font/woff2','.txt':'text/plain','.xml':'application/xml','.mp4':'video/mp4'};

function streamVideo(req, res, file) {
  const { size } = fs.statSync(file);
  const range = req.headers.range?.match(/^bytes=(\d*)-(\d*)$/);
  res.setHeader('Accept-Ranges', 'bytes');
  if (!range || (!range[1] && !range[2])) {
    res.setHeader('Content-Length', size);
    return fs.createReadStream(file).pipe(res);
  }
  const start = range[1] ? Number(range[1]) : Math.max(size - Number(range[2]), 0);
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  if (start > end) {
    res.writeHead(416, { 'Content-Range': `bytes */${size}` });
    return res.end();
  }
  res.writeHead(206, {
    'Content-Range': `bytes ${start}-${end}/${size}`,
    'Content-Length': end - start + 1,
  });
  fs.createReadStream(file, { start, end }).pipe(res);
}

function createPreviewServer(){return http.createServer((req,res)=>{
 if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405,{'Allow':'GET, HEAD'});return res.end('Method not allowed');}
 let file;try{file=path.resolve(directory,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));}catch{res.writeHead(400);return res.end('Invalid URL');}
 if(file!==directory&&!file.startsWith(directory+path.sep)){res.writeHead(403);return res.end('Forbidden');}
 if(fs.existsSync(file+'.html'))file+='.html';else if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
 if(!fs.existsSync(file)){res.statusCode=404;file=path.join(directory,'404.html');}
 const extension=path.extname(file);
 res.setHeader('Content-Type',mime[extension]||'application/octet-stream');res.setHeader('Cache-Control','no-store');
 if(extension==='.mp4') return streamVideo(req,res,file);
 const stream=fs.createReadStream(file).on('error',()=>{res.statusCode=500;res.end('Unable to load this page');});
 if(process.env.TVK_PREVIEW_GZIP==='1'&&/\.(css|html|js|txt|xml)$/.test(extension)){
  res.setHeader('Vary','Accept-Encoding');
  if(/\bgzip\b/.test(req.headers['accept-encoding']||'')){
   res.setHeader('Content-Encoding','gzip');
   return stream.pipe(createGzip({level:constants.Z_BEST_SPEED})).pipe(res);
  }
 }
 stream.pipe(res);
});}
module.exports={createPreviewServer};
if(require.main===module){
 const port=Number(process.env.PORT || 4173);
 createPreviewServer().listen(port,'127.0.0.1',()=>console.log(`TVK preview: http://127.0.0.1:${port}`));
}
