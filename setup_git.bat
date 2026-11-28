@echo off
set GIT="C:\Users\user\AppData\Local\GitHubDesktop\app-3.6.7\resources\app\git\cmd\git.exe"
cd /d "C:\Users\user\.gemini\antigravity\scratch\college-club-website"
%GIT% init
%GIT% config user.name "mohit-silicon"
%GIT% config user.email "mohit-silicon@users.noreply.github.com"
%GIT% add .
%GIT% commit -m "Initial commit of EliteElectra website"
%GIT% branch -M main
%GIT% remote remove origin 2>nul
%GIT% remote add origin https://github.com/mohit-silicon/college-club-website.git
%GIT% status
