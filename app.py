
from flask import Flask, jsonify, render_template
import psutil
import platform
import time

app = Flask(__name__)
start_time = time.time()


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/monitor")
def monitor():
    cpu = psutil.cpu_percent(interval=1)
    memory = psutil.virtual_memory().percent
    disk = psutil.disk_usage("/").percent

    net = psutil.net_io_counters()
    network_sent = round(net.bytes_sent / (1024 * 1024), 2)
    network_received = round(net.bytes_recv / (1024 * 1024), 2)

    if cpu >= 85 or memory >= 90 or disk >= 90:
        health = "Critical"
    elif cpu >= 70 or memory >= 75 or disk >= 75:
        health = "Warning"
    else:
        health = "Healthy"

    data = {
        "hostname": platform.node(),
        "system": platform.system(),
        "cpu_usage": cpu,
        "memory_usage": memory,
        "disk_usage": disk,
        "uptime": round(time.time() - start_time),
        "health": health,
        "network_sent_mb": network_sent,
        "network_received_mb": network_received
    }

    return jsonify(data)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
