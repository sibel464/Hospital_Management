# Simple Video Assembly Script
Write-Host "Starting video assembly..." -ForegroundColor Green

$artifactsDir = "C:\Users\ASUS\.gemini\antigravity\brain\7404cb71-77ea-4b34-a96d-d0103a145123"
$projectDir = "C:\Users\ASUS\Documents\B\hospital_management"
$outputDir = "$projectDir\demo_output"

# Create output directory
New-Item -ItemType Directory -Path $outputDir -Force | Out-Null

# Video segments
$segments = @(
    "step1_dashboard_1763760955959.webp",
    "step2_patients_nav_1763760969471.webp",
    "step3_new_patient_1763761008817.webp",
    "step4_patient_show_1763761066337.webp",
    "step5_patient_edit_1763761082179.webp",
    "step6_patient_delete_1763761191030.webp",
    "step7_doctors_nav_1763761218300.webp",
    "step8_new_doctor_1763761247488.webp",
    "step9_appointments_nav_1763761321158.webp",
    "step10_new_appointment_1763761349180.webp",
    "step11_dashboard_final_1763761414984.webp"
)

Write-Host "Converting WebP to MP4..." -ForegroundColor Yellow
$mp4Files = @()
$index = 1

foreach ($segment in $segments) {
    $inputFile = Join-Path $artifactsDir $segment
    $outputFile = Join-Path $outputDir "segment_$($index.ToString('00')).mp4"
    
    if (Test-Path $inputFile) {
        Write-Host "  Converting $segment..." -ForegroundColor Cyan
        ffmpeg -i "$inputFile" -c:v libx264 -pix_fmt yuv420p -y "$outputFile" 2>&1 | Out-Null
        
        if (Test-Path $outputFile) {
            $mp4Files += $outputFile
            Write-Host "    OK" -ForegroundColor Green
        }
    }
    $index++
}

# Create concat file
Write-Host "`nCreating concat file..." -ForegroundColor Yellow
$concatFile = Join-Path $outputDir "concat_list.txt"
$concatContent = ""
foreach ($file in $mp4Files) {
    $concatContent += "file '$file'`n"
}
$concatContent | Out-File -FilePath $concatFile -Encoding ASCII

# Combine videos
Write-Host "Combining videos..." -ForegroundColor Yellow
$combinedVideo = Join-Path $outputDir "combined_video.mp4"
ffmpeg -f concat -safe 0 -i "$concatFile" -c copy -y "$combinedVideo" 2>&1 | Out-Null

if (Test-Path $combinedVideo) {
    Write-Host "  OK" -ForegroundColor Green
    
    # Add audio
    Write-Host "`nAdding audio..." -ForegroundColor Yellow
    $audioFile = Join-Path $projectDir "demo_full_narration.wav"
    $finalVideo = Join-Path $projectDir "hospital_demo_final.mp4"
    
    if (Test-Path $audioFile) {
        ffmpeg -i "$combinedVideo" -i "$audioFile" -c:v copy -c:a aac -shortest -y "$finalVideo" 2>&1 | Out-Null
        
        if (Test-Path $finalVideo) {
            $fileSize = [math]::Round((Get-Item $finalVideo).Length / 1MB, 2)
            Write-Host "`nSUCCESS!" -ForegroundColor Green
            Write-Host "Final video: $finalVideo" -ForegroundColor Cyan
            Write-Host "Size: $fileSize MB" -ForegroundColor Cyan
        }
    } else {
        Write-Host "Audio not found, copying video only..." -ForegroundColor Yellow
        Copy-Item $combinedVideo $finalVideo
    }
}

Write-Host "`nDone!" -ForegroundColor Green
