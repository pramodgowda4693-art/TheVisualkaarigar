$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$root = Split-Path $PSScriptRoot -Parent
$sourceDir = Join-Path $root 'images'
$outputDir = Join-Path $root 'public/media/thumbs'
New-Item -ItemType Directory -Force -Path $outputDir | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $root 'artifacts') | Out-Null
$encoder = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -EQ 'image/jpeg'
$parameters = New-Object Drawing.Imaging.EncoderParameters 1
$parameters.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality), ([long]82)
$inventory = @()
$seen = @{}
foreach ($file in (Get-ChildItem -LiteralPath $sourceDir -File | Where-Object Extension -In '.jpg','.jpeg','.png','.gif' | Sort-Object Name)) {
  $photo = [Drawing.Image]::FromFile($file.FullName)
  $hash = (Get-FileHash -LiteralPath $file.FullName -Algorithm SHA256).Hash.ToLower()
  $inventory += [ordered]@{ id = $hash.Substring(0,16); originalPath = 'images/' + $file.Name; width = $photo.Width; height = $photo.Height; aspectRatio = [math]::Round($photo.Width / $photo.Height,4); bytes = $file.Length; sha256 = $hash; duplicateOf = $seen[$hash]; category = $null; project = $null; alt = $null; thumbnailPath = $null; optimizedPath = $null; featured = $false; focalPoint = $null; classificationConfidence = 'pending visual classification' }
  if (!$seen.ContainsKey($hash)) { $seen[$hash] = 'images/' + $file.Name }
  $photo.Dispose()
}
$inventory | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath (Join-Path $root 'content/image-inventory.json') -Encoding UTF8
$photos = @(Get-ChildItem -LiteralPath (Join-Path $root 'public/media/projects') -Recurse -File | Where-Object Extension -EQ '.jpg' | Sort-Object FullName)
$sheet = New-Object Drawing.Bitmap 1200,([int]([math]::Ceiling($photos.Count / 7) * 185))
$graphics = [Drawing.Graphics]::FromImage($sheet)
$graphics.Clear([Drawing.Color]::FromArgb(247,245,238))
$graphics.InterpolationMode = [Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$font = New-Object Drawing.Font 'Arial',8
$i = 0
foreach ($file in $photos) {
  $photo = [Drawing.Image]::FromFile($file.FullName)
  $ratio = [math]::Min(800 / $photo.Width, 1000 / $photo.Height)
  $thumb = New-Object Drawing.Bitmap ([int]($photo.Width * $ratio)),([int]($photo.Height * $ratio))
  $g = [Drawing.Graphics]::FromImage($thumb)
  $g.InterpolationMode = [Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.DrawImage($photo, 0, 0, $thumb.Width, $thumb.Height)
  $name = $file.Directory.Name + '--' + $file.Name
  $thumb.Save((Join-Path $outputDir $name), $encoder, $parameters)
  $fit = [math]::Min(160 / $photo.Width, 145 / $photo.Height)
  $x = ($i % 7) * 171
  $y = [math]::Floor($i / 7) * 185
  $graphics.DrawImage($photo, [int]$x, [int]$y, [int]($photo.Width * $fit), [int]($photo.Height * $fit))
  $graphics.DrawString(($i.ToString() + ' ' + $file.BaseName),$font,[Drawing.Brushes]::Black,[single]$x,[single]($y+148))
  $photo.Dispose(); $g.Dispose(); $thumb.Dispose(); $i++
}
$sheet.Save((Join-Path $root 'artifacts/curated-contact-sheet.jpg'),$encoder,$parameters)
$graphics.Dispose(); $sheet.Dispose(); $font.Dispose(); $parameters.Dispose()
Write-Output "Inventoried $($inventory.Count) originals; $($seen.Count) unique files. Created $($photos.Count) thumbnails."
