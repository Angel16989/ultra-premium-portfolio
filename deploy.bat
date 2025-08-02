@echo off
echo 🚀 Building your ultra-premium portfolio...
call npm run build

echo ✨ Build completed! Your production files are in the 'dist' folder.
echo.
echo 📋 DEPLOYMENT OPTIONS:
echo.
echo 1. NETLIFY (Recommended):
echo    - Go to netlify.com
echo    - Drag the 'dist' folder to deploy
echo    - Add your custom domain in settings
echo.
echo 2. VERCEL:
echo    - Go to vercel.com  
echo    - Import project or drag 'dist' folder
echo    - Connect your domain in project settings
echo.
echo 3. TRADITIONAL HOSTING:
echo    - Upload all files from 'dist' folder to your web server
echo    - Point your domain to the hosting directory
echo.
echo 🎯 Your ultra-premium portfolio is ready for deployment!
pause
