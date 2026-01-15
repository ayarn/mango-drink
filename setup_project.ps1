
# Move contents of temp_setup to current directory
Copy-Item -Path "temp_setup\*" -Destination "." -Recurse -Force
Copy-Item -Path "temp_setup\.gitignore" -Destination "." -Force
Copy-Item -Path "temp_setup\.eslintrc.json" -Destination "." -Force
Remove-Item "temp_setup" -Recurse -Force

# Create asset directories
New-Item -ItemType Directory -Force -Path "public/images/mango"
New-Item -ItemType Directory -Force -Path "public/images/chocolate"
New-Item -ItemType Directory -Force -Path "public/images/pomegranate"

# Process Mango assets
$source = "Mango Juice"
$dest = "public/images/mango"
if (Test-Path $source) {
    $files = Get-ChildItem $source -Filter "ezgif-frame-*.jpg" | Sort-Object Name
    $i = 1
    foreach ($file in $files) {
        Copy-Item $file.FullName -Destination "$dest\$i.jpg"
        $i++
    }
}

# Install dependencies
npm install framer-motion clsx tailwind-merge
npm install -D @types/node @types/react @types/react-dom
