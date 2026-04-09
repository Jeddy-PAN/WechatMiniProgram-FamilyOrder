param(
	[string]$ProjectRoot = "",
	[int]$IntervalSeconds = 2,
	[switch]$Once
)

$ErrorActionPreference = "Stop"

if (-not $ProjectRoot) {
	$ProjectRoot = Split-Path -Parent $PSScriptRoot
}

$ProjectRoot = (Resolve-Path $ProjectRoot).Path
$SourceRoot = Join-Path $ProjectRoot "cloudfunctions"
$TargetRoots = @(
	(Join-Path $ProjectRoot "unpackage\dist\dev\mp-weixin"),
	(Join-Path $ProjectRoot "unpackage\dist\build\mp-weixin")
)

function Write-Log {
	param([string]$Message)

	$timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
	Write-Host "[$timestamp] $Message"
}

function Get-SourceStamp {
	param([string]$Path)

	if (-not (Test-Path $Path)) {
		return ""
	}

	$files = Get-ChildItem -Path $Path -Recurse -File | Sort-Object FullName
	if (-not $files) {
		return "empty"
	}

	return ($files | ForEach-Object {
		$relativePath = $_.FullName.Substring($Path.Length).TrimStart('\')
		"$relativePath|$($_.LastWriteTimeUtc.Ticks)|$($_.Length)"
	}) -join "`n"
}

function Sync-ToTarget {
	param(
		[string]$ResolvedSourceRoot,
		[string]$TargetRoot
	)

	if (-not (Test-Path $TargetRoot)) {
		return $false
	}

	$resolvedTargetRoot = (Resolve-Path $TargetRoot).Path
	$targetCloudRoot = Join-Path $resolvedTargetRoot "cloudfunctions"

	if (-not (Test-Path $targetCloudRoot)) {
		New-Item -ItemType Directory -Path $targetCloudRoot -Force | Out-Null
	}

	$resolvedTargetCloudRoot = (Resolve-Path $targetCloudRoot).Path
	if (-not $resolvedTargetCloudRoot.StartsWith($resolvedTargetRoot, [System.StringComparison]::OrdinalIgnoreCase)) {
		throw "Refusing to sync outside target root: $resolvedTargetCloudRoot"
	}

	$null = robocopy $ResolvedSourceRoot $resolvedTargetCloudRoot /MIR /FFT /R:1 /W:1 /NFL /NDL /NJH /NJS /NP
	$exitCode = $LASTEXITCODE
	if ($exitCode -ge 8) {
		throw "robocopy failed for $resolvedTargetRoot with exit code $exitCode"
	}

	Write-Log "Synced cloudfunctions -> $resolvedTargetCloudRoot"
	return $true
}

if (-not (Test-Path $SourceRoot)) {
	throw "Cloudfunctions source not found: $SourceRoot"
}

$ResolvedSourceRoot = (Resolve-Path $SourceRoot).Path
$lastSyncedStampByTarget = @{}

Write-Log "Watching cloudfunctions from $ResolvedSourceRoot"
Write-Log "Targets: $($TargetRoots -join ', ')"

while ($true) {
	$sourceStamp = Get-SourceStamp -Path $ResolvedSourceRoot

	foreach ($targetRoot in $TargetRoots) {
		if (-not (Test-Path $targetRoot)) {
			continue
		}

		$targetCloudRoot = Join-Path $targetRoot "cloudfunctions"
		$needsSync = (-not (Test-Path $targetCloudRoot)) -or ($lastSyncedStampByTarget[$targetRoot] -ne $sourceStamp)

		if ($needsSync) {
			$didSync = Sync-ToTarget -ResolvedSourceRoot $ResolvedSourceRoot -TargetRoot $targetRoot
			if ($didSync) {
				$lastSyncedStampByTarget[$targetRoot] = $sourceStamp
			}
		}
	}

	if ($Once) {
		break
	}

	Start-Sleep -Seconds $IntervalSeconds
}
