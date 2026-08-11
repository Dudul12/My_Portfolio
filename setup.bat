@echo off
echo === Sanidhya Sahoo Portfolio Setup ===
echo.

REM Copy generated images to the images folder
set SRC=C:\Users\dudul\.gemini\antigravity\brain\4ab15f35-16d9-4020-80fd-1c593cdfee47
set DST=images

echo Copying images...
copy "%SRC%\media__1778142995214.png" "%DST%\profile.png" >nul 2>&1
copy "%SRC%\hero_background_1778143125247.png" "%DST%\hero-bg.png" >nul 2>&1
copy "%SRC%\brain_neural_1778143141971.png" "%DST%\brain.png" >nul 2>&1
copy "%SRC%\project_resume_ai_1778143159648.png" "%DST%\project-resume.png" >nul 2>&1
copy "%SRC%\project_database_1778143187315.png" "%DST%\project-db.png" >nul 2>&1
copy "%SRC%\project_webscraping_1778143206361.png" "%DST%\project-scraping.png" >nul 2>&1
copy "%SRC%\project_data_estimation_1778143224445.png" "%DST%\project-data.png" >nul 2>&1

echo Done! Images copied to %DST%
echo.
echo Starting local server on http://localhost:8090 ...
echo Open http://localhost:8090 in your browser
echo Press Ctrl+C to stop the server
python -m http.server 8090
