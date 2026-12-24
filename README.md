# 🚀 ServerWatch – Server Monitoring Dashboard

A real-time server monitoring dashboard built using **Python, Flask, JavaScript, and Docker**.

<p align="left">
  <img src="https://img.shields.io/badge/Python-3.x-3776AB?logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/Flask-Backend-000000?logo=flask&logoColor=white" alt="Flask">
  <img src="https://img.shields.io/badge/JavaScript-Frontend-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Chart.js-Graphs-FF6384?logo=chartdotjs&logoColor=white" alt="Chart.js">
  <img src="https://img.shields.io/badge/Docker-Container-2496ED?logo=docker&logoColor=white" alt="Docker">
  <img src="https://img.shields.io/badge/License-MIT-green" alt="License">
</p>

---

## 🖥️ Dashboard Preview

<p align="center">
  <img src="screenshots/dashboard.png" alt="ServerWatch Dashboard" width="100%">
</p>

<p align="center">
  <i>Live dashboard showing CPU, memory, disk, uptime, network traffic and real-time performance graphs.</i>
</p>

---

## 📌 Project Overview

ServerWatch is a web-based monitoring application designed to monitor system performance and display important server metrics through a modern, responsive dashboard. The Flask backend collects live system statistics with **psutil**, exposes them through a lightweight JSON API, and the frontend polls that API to update the cards and Chart.js graphs in real time — without reloading the page.

---

## ✨ Features

- 🟢 **CPU Usage Monitoring** – real-time processor utilisation
- 🧠 **RAM Usage Monitoring** – live memory utilisation
- 💾 **Disk Usage Monitoring** – storage utilisation
- ⏱️ **Server Uptime Tracking** – running time of the host
- 🌐 **Network Data Sent and Received** – cumulative network traffic
- 📈 **Real-Time Performance Graphs** – CPU and Memory history visualised with Chart.js
- 🩺 **Server Health Status** – Healthy / Warning / Critical thresholds
- 🐳 **Docker Container Deployment** – one-command containerised setup
- 📱 **Responsive Dashboard UI** – works on desktop, tablet and mobile
- 🖥️ **Server Information Panel** – hostname, operating system, connection state

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend development |
| Flask | Web framework & REST API |
| psutil | System / process monitoring |
| HTML5 | Page structure |
| CSS3 | Styling & layout |
| JavaScript | Dynamic updates (fetch polling) |
| Chart.js | Real-time performance graphs |
| Docker | Containerisation |
| Git & GitHub | Version control |

---

## 📊 Dashboard Metrics

| Metric | Description |
|---|---|
| CPU utilisation | Current CPU usage percentage |
| Memory utilisation | RAM used vs. total |
| Disk utilisation | Disk space used vs. total |
| System uptime | Time since the server started |
| Network traffic | Total bytes sent / received |
| Overall system health | Healthy, Warning or Critical |

---

## 📂 Project Structure

```
server-monitoring-dashboard/
│
├── app.py                  # Flask application & monitoring API
├── requirements.txt        # Python dependencies
├── Dockerfile              # Container build instructions
├── .dockerignore
├── static/
│   ├── css/style.css       # Dashboard styling
│   └── js/dashboard.js     # Live data fetching & Chart.js logic
├── templates/
│   └── index.html          # Dashboard UI
├── screenshots/
│   └── dashboard.png       # Dashboard preview (used in this README)
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/HiruniNisansala0122/server-monitoring-dashboard.git
```

### 2. Navigate to the project folder

```bash
cd server-monitoring-dashboard
```

### 3. Create a virtual environment

```bash
python3 -m venv venv
```

### 4. Activate the virtual environment

**Linux / macOS**

```bash
source venv/bin/activate
```

**Windows (PowerShell)**

```powershell
venv\Scripts\Activate.ps1
```

### 5. Install dependencies

```bash
pip install -r requirements.txt
```

### 6. Run the application

```bash
python app.py
```

Then open your browser at:

```
http://127.0.0.1:5000
```

---

## 🐳 Docker Deployment

### Build the Docker image

```bash
docker build -t serverwatch-dashboard .
```

### Run the Docker container

```bash
docker run -d --name serverwatch-container -p 5001:5000 serverwatch-dashboard
```

Then open your browser at:

```
http://127.0.0.1:5001
```

### Useful container commands

```bash
docker ps                        # check the running container
docker logs serverwatch-container   # view container logs
docker stop serverwatch-container   # stop the container
docker rm serverwatch-container     # remove the container
```

---

## 🔌 API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/` | GET | Dashboard UI |
| `/api/metrics` | GET | Returns CPU, memory, disk, uptime, network and health as JSON |

Example response:

```json
{
  "cpu": 0.1,
  "memory": 18.1,
  "disk": 0.4,
  "uptime": "1075 sec",
  "network_sent": "3.74 MB",
  "network_received": "49.22 MB",
  "health": "Healthy"
}
```

---

## 🎯 Project Goals

- Learn real-time system monitoring with Python.
- Understand Flask backend development and JSON APIs.
- Practice Docker containerisation and image builds.
- Improve DevOps and deployment skills.
- Build a practical, portfolio-ready project.

---

## 🚧 Future Improvements

- User authentication for the dashboard
- Historical data storage (SQLite / InfluxDB) and longer chart ranges
- Email / webhook alerts when the server health becomes critical
- Process list and per-core CPU breakdown
- Dark / light theme toggle
- Deploy to a cloud VPS with Nginx + Gunicorn

---

## 👩‍💻 Author

**Hiruni Nisansala**

Software Engineering Student | Aspiring Full-Stack Developer & DevOps Engineer

- GitHub: [HiruniNisansala0122](https://github.com/HiruniNisansala0122)
- LinkedIn: [Hiruni Nisansala](https://www.linkedin.com/in/hiruni-nisansala-93240a3b7/)

---

⭐ If you find this project useful, feel free to star the repository!
