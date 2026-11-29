$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @'
using System;
using System.Drawing;
public static class TVKPhotoMatcher {
 public static double[] Signature(string file) {
  using(var src=Image.FromFile(file)) using(var b=new Bitmap(12,12)) using(var g=Graphics.FromImage(b)) {
   if(Array.IndexOf(src.PropertyIdList,274)>=0){var orientation=BitConverter.ToUInt16(src.GetPropertyItem(274).Value,0);if(orientation==6)src.RotateFlip(RotateFlipType.Rotate90FlipNone);if(orientation==8)src.RotateFlip(RotateFlipType.Rotate270FlipNone);if(orientation==3)src.RotateFlip(RotateFlipType.Rotate180FlipNone);}
   g.DrawImage(src,0,0,12,12); var result=new double[432]; int n=0;
   for(int y=0;y<12;y++)for(int x=0;x<12;x++){var c=b.GetPixel(x,y);result[n++]=c.R;result[n++]=c.G;result[n++]=c.B;}
   return result;
  }
 }
 public static double Distance(double[] a,double[] b) { double sum=0;for(int i=0;i<a.Length;i++)sum+=Math.Abs(a[i]-b[i]);return sum/a.Length; }
}
'@
$root=Split-Path $PSScriptRoot -Parent
$inventory=Get-Content -LiteralPath (Join-Path $root 'content/image-inventory.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$curated=Get-Content -LiteralPath (Join-Path $root 'content/gallery-manifest.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$signatures=@{}
foreach($item in $inventory){if($item.originalPath -notlike '*.gif'){$signatures[$item.originalPath]=[TVKPhotoMatcher]::Signature((Join-Path $root $item.originalPath))}}
$matched=0
foreach($photo in $curated){
 $local=Join-Path $root ('public'+($photo.optimizedPath -replace '\.webp$','.jpg'))
 $signature=[TVKPhotoMatcher]::Signature($local)
 $best=$null; $distance=999
 foreach($item in $inventory){if(!$signatures.ContainsKey($item.originalPath)){continue};$d=[TVKPhotoMatcher]::Distance($signature,$signatures[$item.originalPath]);if($d -lt $distance){$distance=$d;$best=$item}}
 if($best -and $distance -lt 14){
  $photo.originalPath=$best.originalPath
  foreach($item in $inventory | Where-Object sha256 -EQ $best.sha256){$item.project=$photo.project;$item.category=$photo.category;$item.alt=$photo.alt;$item.thumbnailPath=$photo.thumbnailPath;$item.optimizedPath=$photo.optimizedPath;$item.featured=$photo.featured;$item.focalPoint=$photo.focalPoint;$item.classificationConfidence='visually reviewed derivative; source matched by image similarity'}
  $matched++
 }
}
$inventory | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath (Join-Path $root 'content/image-inventory.json') -Encoding UTF8
$curated | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath (Join-Path $root 'content/gallery-manifest.json') -Encoding UTF8
Write-Output "Matched $matched curated photographs to originals; remaining records retain explicit unknown provenance."
