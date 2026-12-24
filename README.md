
# 🚀 ServerWatch – Server Monitoring Dashboard

A real-time server monitoring dashboard built using Python, Flask, JavaScript, and Docker.

## 📌 Project Overview

ServerWatch is a web-based monitoring application designed to monitor system performance and display important server metrics through a modern dashboard.

## ✨ Features

- CPU Usage Monitoring
- RAM Usage Monitoring
- Disk Usage Monitoring
- Server Uptime Tracking
- Network Data Sent and Received
- Real-Time Performance Graphs
- Server Health Status (Healthy, Warning, Critical)
- Docker Container Deployment
- Responsive Dashboard UI

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend Development |
| Flask | Web Framework |
| psutil | System Monitoring |
| HTML5 | Structure |
| CSS3 | Styling |
| JavaScript | Dynamic Updates |
| Chart.js | Performance Graphs |
| Docker | Containerization |
| Git & GitHub | Version Control |

## 🖥️ Dashboard Preview

![ServerWatch Dashboard](screenshots/dashboard.png)

## 📊 Dashboard Metrics

- CPU utilization
- Memory utilization
- Disk utilization
- System uptime
- Network traffic
- Overall system health

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/HiruniNisansala0122/server-monitoring-dashboard.git
```

### 2. Navigate to Project Folder

```bash
cd server-monitoring-dashboard
```

### 3. Create Virtual Environment

```bash
python3 -m venv venv
```

### 4. Activate Virtual Environment

```bash
source venv/bin/activate
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Run Application

```bash
python app.py
```

Open in browser:

http://127.0.0.1:5000

## 🐳 Docker Deployment

### Build Docker Image

```bash
docker build -t serverwatch-dashboard .
```

### Run Docker Container

```bash
docker run -d --name serverwatch-container -p 5001:5000 serverwatch-dashboard
```

Open:

http://127.0.0.1:5001

## 🎯 Project Goals

- Learn real-time system monitoring.
- Understand Flask backend development.
- Practice Docker containerization.
- Improve DevOps and deployment skills.
- Build a practical portfolio project.

## 👩‍💻 Author

**Hiruni Nisansala**

Software Engineering Student | Aspiring Full-Stack Developer & DevOps Engineer

GitHub: [HiruniNisansala0122](https://github.com/HiruniNisansala0122)

LinkedIn: [Hiruni Nisansala](https://www.linkedin.com/in/hiruni-nisansala-93240a3b7/)

---

⭐ If you find this project useful, feel free to star the repository!
