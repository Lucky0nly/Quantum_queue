#!/bin/bash
# Create bin directory
mkdir -p core/bin

# Compile C++ files
echo "Compiling C++ files..."
g++ core/singly.cpp -o core/bin/singly
g++ core/doubly.cpp -o core/bin/doubly
g++ core/circular.cpp -o core/bin/circular

echo "Compilation complete."

# Install Python dependencies
pip install -r backend/requirements.txt
