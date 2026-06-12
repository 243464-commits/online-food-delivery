pipeline {
    agent any
    
    environment {
        DOCKER_IMAGE = 'online-food-delivery'
        CONTAINER_NAME = 'food-delivery-container'
    }
    
    stages {
        stage('1. Fetch Source Code') {
            steps {
                // Clones your fresh repository from GitHub
                git branch: 'main', url: 'https://github.com/243464-commits/online-food-delivery.git'
            }
        }
        
        stage('2. Build Docker Image') {
            steps {
                // Compiles the Dockerfile into a usable image
                sh "docker build -t ${DOCKER_IMAGE} ."
            }
        }
        
        stage('3. Deploy Container') {
            steps {
                script {
                    // Safely stops and removes old container if it exists to avoid port clashes
                    try {
                        sh "docker stop ${CONTAINER_NAME}"
                        sh "docker rm ${CONTAINER_NAME}"
                    } catch (Exception e) {
                        echo "No previous container running, proceeding to launch..."
                    }
                    // Runs the new container
                    sh "docker run -d -p 3000:3000 --name ${CONTAINER_NAME} ${DOCKER_IMAGE}"
                }
            }
        }
    }
}