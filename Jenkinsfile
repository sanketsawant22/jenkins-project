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

        stage('Use Credentials') {
            steps {
                withCredentials([
                    string(
                        credentialsId: 'demo-api-token',
                        variable: 'API_TOKEN'
                    )
                ]) {
                    sh '''
                        if [ -n "$API_TOKEN" ]; then
                            echo "Credential injected successfully!"
                        else
                            echo "Credential is missing!"
                            exit 1
                        fi
                    '''
                }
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
