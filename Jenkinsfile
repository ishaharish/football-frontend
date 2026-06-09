pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'worldcuppoller-frontend'
        DOCKER_TAG = "latest"
    }

    stages {
        stage('Checkout') {
            steps {
                // Checkout code from source control
                checkout scm
            }
        }
        
        stage('Install Dependencies') {
            steps {
                // Install NPM packages
                bat 'npm install'
            }
        }
        
        stage('Build Angular App') {
            steps {
                // Verify the build works on the host
                bat 'npx ng build'
            }
        }
        
        // Add a test stage here when unit tests are implemented
        // stage('Test') {
        //     steps {
        //         bat 'npx ng test --watch=false'
        //     }
        // }
        
        stage('Build Docker Image') {
            steps {
                script {
                    // Build the Docker image natively using multi-stage builds
                    bat "docker build -t ${DOCKER_IMAGE}:${DOCKER_TAG} ."
                }
            }
        }
    }
    
    post {
        always {
            cleanWs()
        }
        success {
            echo 'Frontend pipeline completed successfully!'
        }
        failure {
            echo 'Frontend pipeline failed. Please check the logs.'
        }
    }
}
