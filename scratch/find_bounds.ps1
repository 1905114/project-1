Add-Type -AssemblyName System.Drawing
function Get-CardBoundaries($imagePath) {
    $bmp = New-Object System.Drawing.Bitmap($imagePath)
    $width = $bmp.Width
    $height = $bmp.Height
    
    $minX = $width
    $maxX = 0
    $minY = $height
    $maxY = 0
    
    for ($x = 0; $x -lt $width; $x++) {
        for ($y = 0; $y -lt $height; $y++) {
            $pixel = $bmp.GetPixel($x, $y)
            if ($pixel.A -gt 0 -and ($pixel.R -lt 250 -or $pixel.G -lt 250 -or $pixel.B -lt 250)) {
                if ($x -lt $minX) { $minX = $x }
                if ($x -gt $maxX) { $maxX = $x }
                if ($y -lt $minY) { $minY = $y }
                if ($y -gt $maxY) { $maxY = $y }
            }
        }
    }
    
    $bmp.Dispose()
    return @($minX, $maxX, $minY, $maxY)
}

$grids = @("grid4.png", "grid5.png", "grid6.png", "grid7.png")
foreach ($grid in $grids) {
    $path = "d:\client_spiritual_website-main\public\services\$grid"
    $bounds = Get-CardBoundaries $path
    Write-Host "$grid boundaries: Left=$($bounds[0]), Right=$($bounds[1]), Top=$($bounds[2]), Bottom=$($bounds[3])"
}
