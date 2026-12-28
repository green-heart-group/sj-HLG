param(
 [string]$Binary = "$PSScriptRoot\..\target\x86_64-pc-windows-msvc\release\HLG.exe",
 [switch]$ExternalArt,
 [switch]$CheckReshare,
 [int]$Seconds = 90
)
$ErrorActionPreference='Stop'
$exe=(Resolve-Path -LiteralPath $Binary).Path
$bake=New-Item -ItemType Directory -Path "$PSScriptRoot\..\bake" -Force
$root=Join-Path $bake.FullName ("native-proof-"+(Get-Date -Format 'yyyyMMdd-HHmmss-fff'))
New-Item -Type Directory -Path $root | Out-Null
$scope=Join-Path $root 'HLG-NightLab-25D'
$info=[System.Diagnostics.ProcessStartInfo]::new()
$info.FileName=$exe
$info.WorkingDirectory=[IO.Path]::GetDirectoryName($exe)
$info.Arguments="--verify-lab"
$info.WindowStyle=[System.Diagnostics.ProcessWindowStyle]::Hidden
$info.CreateNoWindow=$true
$info.UseShellExecute=$false
$info.EnvironmentVariables["LOCALAPPDATA"]=$root
$p=[System.Diagnostics.Process]::Start($info)
Write-Output ("process "+$p.Id+" under "+$scope)
$proof=Join-Path $scope ("selftest-"+$p.Id+".json")
$folder=Join-Path $scope ("verify-"+$p.Id)
$done=$p.WaitForExit(1000*$Seconds)
if(-not $done){$p.Kill();$p.WaitForExit(1200) | Out-Null}
if(-not (Test-Path -LiteralPath $proof)){
 foreach($f in @("$scope\startup.txt","$folder\renderer-status.txt")){
 if(Test-Path -LiteralPath $f){Get-Content -LiteralPath $f -Encoding UTF8}
 }
 if(Test-Path -LiteralPath $folder){
 Get-ChildItem -LiteralPath $folder -File | Select-Object Name,Length
 if(Test-Path -LiteralPath "$folder\class.json"){
 $oldState=Get-Content "$folder\class.json" -Raw -Encoding UTF8|ConvertFrom-Json
 $oldState.run.g|Select-Object turn,phase,last
 }}
 throw "No exit report. Completed $done. Code $($p.ExitCode)"
}
$v=Get-Content -LiteralPath $proof -Raw -Encoding UTF8 |ConvertFrom-Json
$v|Select-Object ok,ending,entries,packages,round,score,cries,stepsBehind,items,error,stack|Format-List
$v.frames|Format-Table
if(!$v.ok -or $p.ExitCode -ne 0){ throw 'Windows self-test did not pass' }
$save=Get-Content "$folder\class.json" -Raw -Encoding UTF8 |ConvertFrom-Json
$items=Get-Content "$folder\descriptions.json" -Raw -Encoding UTF8 |ConvertFrom-Json
if(($save.run.g.result -ne 1) -or ($items.entries.'gear.rod' -notmatch '读写核对')){ throw 'Persistence check failed' }
$sidecar=Join-Path (Split-Path -LiteralPath $exe) "HLG.texts.json"
if ((Test-Path -LiteralPath $sidecar) -and $v.packages -ne 108) {throw 'bundle not loaded'}
$exportFile=Join-Path $folder '分享检验.zip'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip=[IO.Compression.ZipFile]::OpenRead($exportFile)
try{
 $paths=@('HLG.exe','HLG.texts.json','怎么玩.txt','THIRD-PARTY-NOTICES.txt')
 if($ExternalArt){
    $art=Join-Path (Split-Path -LiteralPath $exe) 'art'
    $images=@(Get-ChildItem -LiteralPath $art -File -Filter '*.png')
    if(!$images.Count){throw 'missing art'}
    foreach($img in $images){
        $path='art/'+$img.Name
        $paths+=$path
        $item=$zip.GetEntry($path)
        if(!$item){throw "missing $path"}
        $imageStream=$item.Open()
        try{if((Get-FileHash -InputStream $imageStream).Hash -ne (Get-FileHash -LiteralPath $img.FullName).Hash){throw "changed $path"}}finally{$imageStream.Dispose()}
    }
 }
 if($zip.Entries.Count -ne $paths.Count -or (Compare-Object -ReferenceObject $paths -DifferenceObject @($zip.Entries.FullName))){throw 'incorrect share scope'}
 $stream=$zip.GetEntry('HLG.exe').Open()
 try{if((Get-FileHash -InputStream $stream).Hash -ne (Get-FileHash -LiteralPath $exe).Hash){throw 'shared exe changed'}}finally{$stream.Dispose()}
 $text=[IO.StreamReader]::new($zip.GetEntry('HLG.texts.json').Open(),[Text.Encoding]::UTF8)
 try{$full=$text.ReadToEnd()|ConvertFrom-Json}finally{$text.Dispose()}
 if($full.entries.'gear.rod' -notmatch '读写核对' -or @($full.entries.PSObject.Properties).Count -ne 108){throw 'shared text'}
 if(Test-Path -LiteralPath $sidecar){
   $orig=Get-Content $sidecar -Encoding UTF8 -Raw|ConvertFrom-Json
   if($full.entries.'gear.rod' -ceq $orig.entries.'gear.rod'){throw 'check did not change the item'}
   foreach($entry in $orig.entries.PSObject.Properties){
     if($entry.Name -ne 'gear.rod' -and $full.entries.($entry.Name) -cne $entry.Value){throw ('changed '+$entry.Name)}
   }
 }
}finally{$zip.Dispose()}
Write-Output ('PASS native '+(Get-FileHash -LiteralPath $exe -Algorithm SHA256).Hash)
if($CheckReshare){
    # Only unpack the ZIP after all names and bytes have been verified above.
    $unpacked=Join-Path $root 'reshare'
    [IO.Compression.ZipFile]::ExtractToDirectory($exportFile,$unpacked)
    & "$PSScriptRoot\test-native.ps1" -Binary "$unpacked\HLG.exe" -ExternalArt:$ExternalArt -Seconds $Seconds
    Write-Output 'PASS reshare'
}
