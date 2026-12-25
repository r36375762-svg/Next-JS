
// node {
//     def appDir = '/var/www/nextjs-app'

//     stage('Clean Workspace') {
//         echo 'Cleaning Jenkins Workspace'
//         deleteDir()
//     }

//     stage('Clone Repo') {
//         echo 'Cloning GitHub repository'

//         git(
//             branch: 'main',
//             url: 'https://github.com/r36375762-svg/Next-JS'
//         )
//     }

//     stage('Deploy to EC2') {
//         echo 'Deploying Next.js application to EC2'

//         sh """
//             set -e

//             echo "Creating application directory"

//             sudo mkdir -p ${appDir}
//             sudo chown -R jenkins:jenkins ${appDir}

//             echo "Copying project files"

//             rsync -av --delete \
//                 --exclude='.git' \
//                 --exclude='node_modules' \
//                 ./ ${appDir}/

//             cd ${appDir}

//             echo "Installing dependencies"

//             npm ci

//             echo "Building Next.js application"

//             npm run build

//             echo "Stopping previous PM2 application"

//             pm2 delete nextjs-app || true

//             echo "Starting Next.js application"

//             pm2 start npm --name nextjs-app -- start

//             pm2 save

//             echo "Checking application"

//             sleep 5
//             pm2 status

//             curl -f http://localhost:3000

//             echo "Deployment completed successfully"
//         """
//     }
// }



node {
    def appDir = '/var/www/nextjs-app'

    stage('Clean Workspace') {
        echo 'Cleaning Jenkins Workspace'
        deleteDir()
    }

    stage('Clone Repository') {
        echo 'Cloning GitHub Repository'

        git(
            branch: 'main',
            url: 'https://github.com/r36375762-svg/Next-JS'
        )
    }

    stage('Deploy to EC2') {
        echo 'Deploying Next.js Application'

        sh """
            set -e

            echo "Step 1: Preparing application directory"

            sudo mkdir -p ${appDir}
            sudo chown -R jenkins:jenkins ${appDir}

            echo "Step 2: Copying project files"

            rsync -av --delete \
                --exclude='.git' \
                --exclude='node_modules' \
                ./ ${appDir}/

            cd ${appDir}

            echo "Step 3: Installing dependencies"

            npm install

            echo "Step 4: Building Next.js application"

            npm run build

            echo "Step 5: Starting or restarting application"

            if pm2 describe nextjs-app > /dev/null 2>&1; then
                pm2 restart nextjs-app --update-env
            else
                pm2 start npm --name nextjs-app -- start
            fi

            echo "Step 6: Saving PM2 process"

            pm2 save

            echo "Step 7: Checking application health"

            count=0

            until curl -fsS http://localhost:3000 > /dev/null; do
                count=$((count + 1))

                if [ "$count" -ge 15 ]; then
                    echo "Application failed to respond"
                    pm2 logs nextjs-app --lines 50 --nostream
                    exit 1
                fi

                sleep 2
            done

            echo "Application is running successfully"
        """
    }
}
