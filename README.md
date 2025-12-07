# Linked List Visualizer

A web-based visualization tool for Singly, Doubly, and Circular Linked Lists, powered by a C++ core.

## How to Start locally

### 1. Start the Backend
The backend handles the logic using C++ executables.

```bash
cd backend
# Install dependencies (first time only)
pip install -r requirements.txt
# Start the server
python app.py
```
- Server will run at: [http://localhost:8000](http://localhost:8000)

### 2. Start the Frontend
The frontend is built with Next.js.

```bash
cd frontend
# Install dependencies (first time only)
npm install
# Start the development server
npm run dev
```
- App will run at: [http://localhost:3000](http://localhost:3000)

## Requirements
- Python 3.x
- Node.js (v18+)
- G++ (MinGW on Windows) for compiling C++ files in `core//`.
