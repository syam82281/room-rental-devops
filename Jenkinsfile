pipeline {
    agent any

    environment {
        PROJECT_DIR = "/root/room-rental-devops"
    }

    stages {

        stage('Checkout Code') {
            steps {
                git 'https://github.com/syam82281/room-rental-devops.git'
            }
        }

        stage('Build Docker Images') {
            steps {
                sh 'cd $PROJECT_DIR && docker-compose down'
                sh 'cd $PROJECT_DIR && DOCKER_BUILDKIT=0 docker-compose up -d --build'
            }
        }

        stage('Verify Containers') {
            steps {
                sh 'docker ps'
            }
        }
    }
}
