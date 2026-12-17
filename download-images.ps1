# Downloads your images from your Framer site into assets/img
# Run once:  right-click this file > "Run with PowerShell"
#   or in a terminal:  powershell -ExecutionPolicy Bypass -File download-images.ps1

$ErrorActionPreference = "Stop"
$dest = Join-Path $PSScriptRoot "assets\img"
New-Item -ItemType Directory -Force -Path $dest | Out-Null
$images = @{
  "portrait.png" = "xZnjnSK2IUi5J3cRxmhGlyoecUM.png"
  "sticker-bolt.png" = "lIIjRX5gxRdY7UWw5wqIXicPOA.png"
  "sticker-star.png" = "OLDYsHB9RMavvQrkVRNy08ZXYE.png"
  "texture.png" = "rR6HYXBrMmX4cRpXfXUOvpvpB0.png"
  "sentra-cover.png" = "UQ2NAdPUbprzzaYFsBfVTOnDzY.png"
  "sentra-2.png" = "S2JwemvFaJ5UiIHQBQpPTLXUzfU.png"
  "secure-exam-cover.png" = "LSxYuC4Le0Y2RyMqK11GBX8rLY.png"
  "secure-exam-2.png" = "OhbRAnR6xxbuQca6qwfypEfoU.png"
  "chat-cover.jpg" = "lKWThiRSehIjgW0LFkYnpvwxW6Q.jpg"
  "chat-2.jpg" = "3DoiAxv6rFPWftjcqV1G7VF1w.jpg"
  "cvhub-cover.png" = "jxq3ZJR9MPuuJT7p0nOLZCnfSM.png"
  "cvhub-2.png" = "l4rf7QTODVE1xKEySe7uH2Cm1Q.png"
}
foreach ($name in $images.Keys) {
  $url = "https://framerusercontent.com/images/" + $images[$name]
  Write-Host "Downloading $name"
  Invoke-WebRequest -Uri $url -OutFile (Join-Path $dest $name) -UseBasicParsing
}
Write-Host "Done. All images are in assets\img"
