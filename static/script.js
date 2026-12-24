
const ctx = document.getElementById("performanceChart");

const performanceChart = new Chart(ctx, {
    type: "line",
    data: {
        labels: [],
        datasets: [
            {
                label: "CPU Usage %",
                data: [],
                borderColor: "#38BDF8",
                backgroundColor: "rgba(56,189,248,0.12)",
                borderWidth: 3,
                pointRadius: 3,
                tension: 0.4,
                fill: true
            },
            {
                label: "Memory Usage %",
                data: [],
                borderColor: "#A78BFA",
                backgroundColor: "rgba(167,139,250,0.12)",
                borderWidth: 3,
                pointRadius: 3,
                tension: 0.4,
                fill: true
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: {
                    color: "#CBD5E1"
                }
            }
        },
        scales: {
            x: {
                ticks: { color: "#94A3B8" },
                grid: { color: "rgba(148,163,184,0.1)" }
            },
            y: {
                min: 0,
                max: 100,
                ticks: { color: "#94A3B8" },
                grid: { color: "rgba(148,163,184,0.1)" }
            }
        }
    }
});

async function updateDashboard() {
    try {
        const response = await fetch("/api/monitor");

        if (!response.ok) {
            throw new Error("Monitoring data unavailable");
        }

        const data = await response.json();

        document.getElementById("cpu").textContent =
            data.cpu_usage + "%";

        document.getElementById("memory").textContent =
            data.memory_usage + "%";

        document.getElementById("disk").textContent =
            data.disk_usage + "%";

        document.getElementById("uptime").textContent =
            data.uptime + " sec";

        document.getElementById("hostname").textContent =
            data.hostname;

        document.getElementById("system").textContent =
            data.system;

        // Server Health Status
        const healthElement = document.getElementById("health");

        healthElement.textContent = data.health;
        healthElement.className =
            "health-status " + data.health.toLowerCase();

        // Network Monitoring
        document.getElementById("networkSent").textContent =
            data.network_sent_mb + " MB";

        document.getElementById("networkReceived").textContent =
            data.network_received_mb + " MB";

        // Performance Graph
        const currentTime = new Date().toLocaleTimeString();

        performanceChart.data.labels.push(currentTime);

        performanceChart.data.datasets[0].data.push(data.cpu_usage);
        performanceChart.data.datasets[1].data.push(data.memory_usage);

        if (performanceChart.data.labels.length > 20) {
            performanceChart.data.labels.shift();

            performanceChart.data.datasets.forEach(dataset => {
                dataset.data.shift();
            });
        }

        performanceChart.update();

    } catch (error) {
        console.error("Monitoring Error:", error);
    }
}

updateDashboard();
setInterval(updateDashboard, 3000);
