# Windows x64 release builder. Stages only known game files. Never reads a save directory.
[CmdletBinding()]
param(
    [switch]$Standalone,
    [switch]$Verify,
    [switch]$Rebundle
)
$ErrorActionPreference='Stop'
$project=(Resolve-Path -LiteralPath "$PSScriptRoot\..").Path
$oldFlags=$env:CARGO_ENCODED_RUSTFLAGS
Push-Location -LiteralPath $project
try {
    if($Rebundle){
        & node tools\bundle.cjs
        if($LASTEXITCODE){ throw 'UI build failed' }
    }
    $meta=& cargo metadata --no-deps --locked --format-version 1
    if($LASTEXITCODE){ throw 'Could not read Cargo metadata' }
    $meta=$meta|ConvertFrom-Json
    $version=($meta.packages|Where-Object name -eq 'hlg_late').version
    $triple='x86_64-pc-windows-msvc'
    $mode='Windows_x64'
    $flags=@('--locked','--release','--target',$triple)
    if($Standalone){$mode='Standalone_x64'}else{$flags+=@('--features','external-art')}
    # Use Rust's native path mapping to keep development paths out of diagnostics.
    if(!$env:CARGO_ENCODED_RUSTFLAGS -and !$env:RUSTFLAGS) {
        $cargoHome=if($env:CARGO_HOME){$env:CARGO_HOME}else{Join-Path $env:USERPROFILE '.cargo'}
        $env:CARGO_ENCODED_RUSTFLAGS=@('-C','target-feature=+crt-static',
            "--remap-path-prefix=$env:USERPROFILE=local",
            "--remap-path-prefix=$cargoHome=cargo",
            "--remap-path-prefix=$project=nightlab",
            "--remap-path-prefix=$($meta.target_directory)=target") -join [char]31
    }
    if($Verify){
        & cargo test @flags
        if($LASTEXITCODE){throw 'Cargo tests failed'}
    }
    & cargo build @flags
    if($LASTEXITCODE){throw 'Build failed'}
    $exe=Join-Path $meta.target_directory "$triple\release\HLG.exe"
    if(!(Test-Path -LiteralPath $exe -PathType Leaf)){throw "Missing $exe"}
    $catalog=Get-Content -Raw -Encoding UTF8 -LiteralPath 'HLG.texts.json'|ConvertFrom-Json
    if($catalog.version -ne 1 -or @($catalog.entries.PSObject.Properties).Count -ne 108){
        throw 'Expected the full 0.6.1 text catalogue with 108 entries'
    }
    $name="HLG_NightLab_$($version)_$mode"
    $dir=Join-Path $project ("dist\"+$name+"-"+(Get-Date -Format 'yyyyMMdd-HHmmss-fff'))
    $null=New-Item -ItemType Directory -Path $dir
    Copy-Item -LiteralPath $exe,'HLG.texts.json','tools\怎么玩.txt','THIRD-PARTY-NOTICES.txt' -Destination $dir
    if(!$Standalone){
        $art=New-Item -ItemType Directory -Path "$dir\art"
        Get-ChildItem -LiteralPath assets -File -Filter '*.png'|Copy-Item -Destination $art.FullName
    }
    if($Verify){
        & "$PSScriptRoot\test-native.ps1" -Binary "$dir\HLG.exe" -ExternalArt:(!$Standalone) -CheckReshare
    }
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $output="$dir.zip"
    [IO.Compression.ZipFile]::CreateFromDirectory($dir,$output,[IO.Compression.CompressionLevel]::Optimal,$false,[Text.Encoding]::UTF8)
    Write-Output "Player: $dir\HLG.exe"
    Write-Output "ZIP: $output"
    Write-Output "SHA256: $((Get-FileHash -LiteralPath $output).Hash)"
} finally {
    $env:CARGO_ENCODED_RUSTFLAGS=$oldFlags
    Pop-Location
}
