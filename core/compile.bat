@echo off
cd /d "%~dp0"
if not exist bin mkdir bin
g++ singly.cpp -o bin/singly
g++ doubly.cpp -o bin/doubly
g++ circular.cpp -o bin/circular
echo Compilation complete.
