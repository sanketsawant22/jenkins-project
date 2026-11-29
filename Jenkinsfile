pipeline {
    agent any

    tools {
        nodejs 'NodeJS-22'
    }

    stages {
        
        stage('Check Runtime') {
            steps {
                sh 'node --version'
                sh 'npm --version'
            }
        }
        
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        // stage('Use Credentials') {
        //     steps {
        //         withCredentials([
        //             string(
        //                 credentialsId: 'demo-api-token',
        //                 variable: 'API_TOKEN'
        //             )
        //         ]) {
        //             sh '''
        //                 if [ -n "$API_TOKEN" ]; then
        //                     echo "Credential injected successfully!"
        //                 else
        //                     echo "Credential is missing!"
        //                     exit 1
        //                 fi
        //             '''
        //         }
        //     }
        // }

        // stage('Create Artifact') {
        //     steps {
        //         sh '''
        //             echo "Build Number: $BUILD_NUMBER" > build-info.txt
        //             echo "Application: Jenkins Practice" >> build-info.txt
        //         '''

        //         archiveArtifacts artifacts: 'build-info.txt',
        //                         fingerprint: true
        //     }
        // }

        stage('Build Docker Image') {
            steps {
                sh '''
                    docker build -t jenkins-practice-app:${BUILD_NUMBER} .
                '''
            }
        }
        

        stage('Deploy Container') {
            steps {
                sh '''
                    docker rm -f jenkins-practice-deploy || true

                    docker run -d \
                        --name jenkins-practice-deploy \
                        -p 3001:3000 \
                        jenkins-practice-app:${BUILD_NUMBER}
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    echo "Checking application health..."

                    attempt=1

                    while [ $attempt -le 10 ]; do

                        if docker exec jenkins-practice-deploy node -e "
                            fetch('http://localhost:3000/health')
                                .then(response => process.exit(response.ok ? 0 : 1))
                                .catch(() => process.exit(1))
                        "; then

                            echo "Application is healthy!"
                            exit 0
                        fi

                        echo "Attempt $attempt failed. Retrying in 3 seconds..."

                        sleep 3
                        attempt=$((attempt + 1))
                    done

                    echo "Application health check failed!"
                    exit 1
                '''
            }
        }


    }

    post {
        success {
            echo 'CI Pipeline completed successfully!'
        }

        failure {
            echo 'CI Pipeline failed!'
        }

        always {
            echo 'Pipeline execution finished.'
        }
    }
}
