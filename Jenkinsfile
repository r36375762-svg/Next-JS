
node {
    def appDir = '/var/www/nextjs-app'

    stage('Clean Workspace') {
        echo 'Cleaning Jenkins Workspace'
        deleteDir()
    }

    stage('Clone Repo') {
        echo 'Cloning GitHub repository'

        git(
            branch: 'main',
            url: 'https://github.com/r36375762-svg/Next-JS'
        )
    }

    stage('Deploy to EC2') {
        echo 'Deploying Next.js application to EC2'

        sh """
            set -e

            echo "Creating application directory"

            sudo mkdir -p ${appDir}
            sudo chown -R jenkins:jenkins ${appDir}

            echo "Copying project files"

            rsync -av --delete \
                --exclude='.git' \
                --exclude='node_modules' \
                ./ ${appDir}/

            cd ${appDir}

            echo "Installing dependencies"

            npm install

            echo "Building Next.js application"

            npm run build

            echo "Stopping previous PM2 application"

            pm2 delete nextjs-app || true

            echo "Starting Next.js application"

            pm2 start npm --name nextjs-app -- start

            pm2 save

            echo "Checking application"

            sleep 5
            pm2 status

            curl -f http://localhost:3000

            echo "Deployment completed successfully"
        """
    }
}
