const fs=require('fs'),path=require('path'),ts=require('typescript');
require.extensions['.ts']=(module,filename)=>module._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,filename);
const root=path.resolve(__dirname,'..');
const {getProjectsByCategory}=require('../content/projects.ts');
const photos=getProjectsByCategory('all').flatMap(project=>[project.coverImage,...project.gallery].map(photo=>({id:photo.id,project:project.slug,category:project.category,alt:photo.alt,width:photo.width,height:photo.height,aspectRatio:photo.width/photo.height,originalPath:null,optimizedPath:photo.src,thumbnailPath:'/media/thumbs/'+photo.src.split('/').slice(-2).join('--'),featured:project.featured,focalPoint:photo.focalPoint??{x:50,y:50},classificationConfidence:'visually reviewed; project and occasion names are descriptive'})));
fs.writeFileSync(path.join(root,'content/gallery-manifest.json'),JSON.stringify(photos,null,2));
console.log('Wrote',photos.length,'curated image records.');
