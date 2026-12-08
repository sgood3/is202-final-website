
# UMBC Campus Navigator

A multipurpose interactive campus map web application designed for UMBC students, visiting parents, and campus guests. Built with **Bootstrap 5.3**, **Leaflet.js**, and containerized with **Docker** and **Nginx**.

- **Live Website (GitHub Pages):** https://sgood3.github.io/is202-final-website/
- **GitHub Repository:** https://github.com/sgood3/is202-final-website
- **Docker Hub Repository:** https://hub.docker.com/r/seangood3/is202-final-website/tags

---

## Features & Use Cases

1. **Campus Portal Login:** Role-based sign-in screen supporting **Student** and **Parent / Visitor** actors (includes a one-click demo auto-fill option).
2. **Location Search:** Search by building name, classroom code (e.g., `ITE 227`), faculty office, or parking garage with validation feedback when a query is not found.
3. **Walking Directions & GPS Navigation:** Calculates walking distance and estimated travel time from your current GPS position—or prompts for a manual starting location when GPS is unavailable.
4. **Building Information Directory:** Displays floor counts, roof/patio access rules, departmental offices, and key classrooms/labs (including maintenance/restricted status notices).
5. **Parking Details & Live Availability:** Displays permit types, total lot capacities, and real-time open parking space counts (with fallback notices when live sensor feeds are offline).
6. **Campus Services & Amenities:** Filters restrooms, dining spots, administrative offices, and quiet reflection/study spaces by campus zone and marks exact floor and room locations on the map.

---

## How to Run with Docker (Step-by-Step)

### Prerequisites
- Install and open **[Docker Desktop](https://www.docker.com/products/docker-desktop/)** on your machine.

### Option 1: Pull and Run from Docker Hub (Recommended)

1. **Open your terminal** (Command Prompt, PowerShell, or macOS/Linux Terminal).
2. **Pull the latest image** from Docker Hub:
   ```bash
   docker pull seangood3/is202-final-website:latest
Start the container on port 8080:

Bash
docker run -d --name umbc-campus-navigator -p 8080:80 seangood3/is202-final-website:latest
Open the application in your web browser:

Plaintext
http://localhost:8080
Sign in on the login page:

Username: retriever (or click Auto-Fill Demo Login)

Password: umbc2026

Option 2: Build and Run Locally from Source Code
Clone this repository:

Bash
git clone [https://github.com/sgood3/is202-final-website.git](https://github.com/sgood3/is202-final-website.git)
cd is202-final-website
Build the Docker image locally:

Bash
docker build -t umbc-campus-navigator .
Run the container:

Bash
docker run -d --name umbc-campus-navigator -p 8080:80 umbc-campus-navigator
Open in your browser: Visit http://localhost:8080.

Stopping & Removing the Container
When you are finished testing, you can stop and remove the container with:

Bash
docker stop umbc-campus-navigator
docker rm umbc-campus-navigator
Project Structure
Plaintext
is202-final-website/
├── .github/
│   └── workflows/
│       └── docker-publish.yml   # GitHub Actions CI/CD workflow for Docker Hub
├── .dockerignore                # Excludes Git metadata from the Docker image
├── Dockerfile                   # Nginx Alpine container configuration
├── index.html                   # Login portal page
├── map.html                     # Interactive UMBC Campus Navigator dashboard
├── campus-data.js               # Campus buildings, parking lots, and services dataset
└── README.md                    # Project documentation and Docker setup guide
'@ | Set-Content -Path "README.md" -Encoding UTF8; git add README.md; git commit -m "Add README with Docker setup instructions"; git push origin main
