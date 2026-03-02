# 🚀 Warehouse Optimization Platform (WOP)

A high-performance, full-stack optimization engine designed to simulate and solve real-world warehouse logistics challenges, including **Robot Pathfinding** and **Task Scheduling**.

![Platform Preview](https://img.shields.io/badge/Status-Production--Ready-emerald?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Stack-FastAPI%20%7C%20React%20%7C%20Docker-blue?style=for-the-badge)

---
# Project Screenshots

## Home
![Home Screenshot](assets/home.png)

## Analytics
![Analytics Screenshot](assets/analytics.png)

## Pathfinder
![Pathfinder Screenshot](assets/pathfinder.png)

## Pathfinder Result
![Pathfinder Result](assets/pathfinder2.png)

## Task Scheduling
![Task Scheduling](assets/taskscheduling.png)

## 🌟 Core Features

### 1. Pathfinding Optimization Engine
- **Multiple Algorithms**: Implements **A*** (Heuristic), **Dijkstra** (Shortest Path), and **BFS** (Unweighted).
- **Interactive Grid**: Dynamic warehouse floor simulation with custom obstacle placement, start/end point configuration, and real-time animation.
- **Metric Tracking**: Measures search latency (ms), node exploration count, and path efficiency.

### 2. Intelligent Task Scheduler
- **Solver Engines**: Supports **Priority-Weighted**, **Shortest Job First (SJF)**, and **Greedy Resource Allocation**.
- **Gantt Visualization**: Adaptive timeline visualization showing the optimized execution pipeline for robot tasks.
- **Efficiency Analysis**: Calculates average waiting time and total pipeline span.

### 3. Performance Monitoring
- **Real-time Analytics**: Built-in telemetry system tracking engine throughput and operation success.
- **Global Logs**: Historical record of every optimization request for auditing and benchmarking.
- **High-Tech UI**: Sleek, glassmorphic dark interface built for modern industrial dashboards.

---

## 🛠 Tech Stack

| Component | Technology |
| :--- | :--- |
| **Backend** | Python 3.10+, FastAPI, Pydantic, Uvicorn |
| **Frontend** | React 19, Vite, Tailwind CSS 4, Framer Motion, Recharts |
| **Icons** | Lucide-React |
| **API Client** | Axios |
| **Infrastructure** | Docker, Docker Compose |

---

## 🚀 Getting Started

### Prerequisites
- [Python 3.10+](https://www.python.org/downloads/)
- [Node.js 18+](https://nodejs.org/)
- [Docker](https://www.docker.com/) (Optional, for containerized run)

### Local Environment Setup

#### 1. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

#### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

### Running with Docker (Recommended)
```bash
docker-compose up --build
```

---

## 📂 Project Architecture

```text
pathfinder/
├── backend/                # FastAPI Optimization Engines
│   ├── routers/            # API Route definitions
│   ├── services/           # Business logic & Algorithms
│   └── models/             # Pydantic data schemas
├── frontend/               # React Dashboard & Visualizers
│   ├── src/pages/          # Functional views (Pathfinding, Scheduling)
│   ├── src/components/     # Shared UI library (Glass cards, Buttons)
│   └── src/services/       # API integration layer
└── docker-compose.yml      # Orchestration config
```

---

## 📊 API Documentation

Once the backend is running, you can access the interactive API docs at:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

