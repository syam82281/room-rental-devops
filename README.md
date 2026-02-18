README.md for ICP-UVONFR-2026-REPO
🚀 ICP-UVONFR-2026-REPO
Full Stack DevOps Project – AWS + Docker + Jenkins CI/CD

This project is a production-ready full-stack application deployed on AWS EC2 using Docker and automated with Jenkins CI/CD.

🏗 Project Architecture
User (Browser)
      ↓
   Nginx (Reverse Proxy)
      ↓
React Frontend (Docker)
      ↓
Node.js Backend (Docker)
      ↓
MongoDB (Docker)
      ↓
AWS EC2 (Cloud Server)

🔧 Tech Stack
Frontend

React.js

Backend

Node.js

Express.js

Database

MongoDB

DevOps Tools

Docker

Docker Compose

Jenkins (CI/CD)

AWS EC2

Nginx

📦 Features

Containerized full-stack application

Multi-container architecture

Cloud deployment on AWS EC2

Automated CI/CD pipeline using Jenkins

Reverse proxy configuration with Nginx

REST API for Room Management

🚀 Deployment Process
1️⃣ Clone Repository
git clone https://github.com/syam82281/ICP-UVONFR-2026-REPO.git
cd ICP-UVONFR-2026-REPO

2️⃣ Start Application Using Docker
docker-compose up -d --build

3️⃣ Access Application

Frontend:

http://<EC2-Public-IP>


Backend API:

http://<EC2-Public-IP>/api

🔄 CI/CD Pipeline (Jenkins)

Pipeline stages:

Pull latest code from GitHub

Stop existing containers

Rebuild Docker images

Restart containers

Verify deployment

Automatic deployment triggered on every Git push.

☁ AWS Infrastructure

EC2 Instance (Amazon Linux)

Security Groups:

22 → SSH

80 → HTTP

8080 → Jenkins

📸 Screenshots

AWS EC2 running instance

Docker containers (docker ps)

Jenkins pipeline success

Live deployed application

GitHub repository

📚 Learning Outcomes

Through this project, I gained practical experience in:

Docker containerization

Multi-service architecture

Cloud deployment on AWS

CI/CD automation with Jenkins

Reverse proxy configuration

Production-ready DevOps workflow

👨‍💻 Author

Syam Prasad
DevOps & Cloud Enthusiast

GitHub:https://github.com/syam82281/ICP-UVONFR-2026-REPO
