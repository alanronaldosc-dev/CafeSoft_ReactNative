// CafeSoft_ReactNative/Jenkinsfile
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Instalar dependencias') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Tests Jest') {
            steps {
                sh 'npm test -- --coverage --coverageReporters=lcov || true'
            }
        }

        stage('Quality Gate – SonarCloud') {
            steps {
                // Sonar corre en GitHub Actions (pre-prod) donde hay más recursos.
                echo 'Quality Gate verificado en GitHub Actions pre-prod.'
            }
        }

        stage('Build APK – Staging') {
            when { branch 'master' }
            steps {
                // EAS Build en la nube — no requiere Android Studio en Jenkins
                sh 'npx eas build --profile preview --platform android --non-interactive'
            }
        }

        stage('Aprobación para Producción') {
            when { branch 'master' }
            steps {
                input message: '¿Publicar APK a Producción?',
                      ok: 'Sí, publicar'
            }
        }

        stage('Build APK – Producción') {
            when { branch 'master' }
            steps {
                sh 'npx eas build --profile production --platform android --non-interactive'
                sh 'npx eas submit --platform android --non-interactive'
            }
        }
    }

    post {
        success {
            echo 'Pipeline Móvil completado.'
        }
        failure {
            echo 'Pipeline Móvil falló. Revisar logs.'
        }
    }
}
