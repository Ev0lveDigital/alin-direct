📱 PART 2 — HOW TO CREATE MOBILE APPS (EXPO)

You will build:

Rider App

Customer App

Using:
React Native + Expo

🛠 Step 1 — Install Required Tools

Install:

Node.js (LTS)

https://nodejs.org

Verify:

node -v
npm -v
Install Expo CLI
npm install -g expo

OR (recommended modern way):

npx create-expo-app
📂 Step 2 — Create Customer App
npx create-expo-app alin-customer
cd alin-customer
npm start
📂 Step 3 — Create Rider App
npx create-expo-app alin-rider
cd alin-rider
npm start
📦 Step 4 — Install Required Packages

Inside each app:

npm install axios
npm install @react-navigation/native
npm install @react-navigation/stack
npm install react-native-maps
npm install firebase
npm install expo-notifications
npm install expo-location
🔥 Step 5 — Firebase Setup

Go to Firebase Console

Create new project

Add:

Android app

iOS app

Download config files:

google-services.json (Android)

GoogleService-Info.plist (iOS)

For Expo (managed workflow):
Use Firebase JS SDK config instead of native files.

🍎 Step 6 — iOS Build (Expo)

You need:

Apple Developer Account ($99/year)

Build:

npx expo build:ios

Modern method (recommended):

npx expo eas build -p ios
🤖 Step 7 — Android Build

You need:

Google Play Developer Account ($25 one-time)

Build:

npx expo eas build -p android
🏗 Step 8 — Configure app.json

Example:

{
  "expo": {
    "name": "ALiN Customer",
    "slug": "alin-customer",
    "version": "1.0.0",
    "android": {
      "package": "com.alin.customer"
    },
    "ios": {
      "bundleIdentifier": "com.alin.customer"
    }
  }
}

Each tenant (white-label) can override:

name

icon

splash

colors

💻 PART 3 — HOW TO CONFIGURE VS CODE
1️⃣ Install VS Code

Download from:
https://code.visualstudio.com

2️⃣ Recommended Extensions

Install:

ES7+ React/Redux Snippets

Prettier

ESLint

GitLens

Tailwind CSS IntelliSense (if using Tailwind)

DotENV

Laravel Extension Pack (for backend)

3️⃣ Configure Prettier

Create .prettierrc

{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "all"
}
4️⃣ Configure ESLint

Run:

npx eslint --init

Choose:

React

JavaScript

Airbnb style guide (optional)

5️⃣ Setup Environment Variables

Create .env

API_URL=https://api.yourdomain.com
FIREBASE_API_KEY=xxxxx
FIREBASE_PROJECT_ID=xxxxx

Use:

npm install react-native-dotenv
6️⃣ Running Apps in Development

Start Expo:

npm start

Scan QR with Expo Go app.

🏗 Recommended Project Structure
/src
  /api
  /components
  /screens
  /navigation
  /services
  /store
  /utils
🚀 DEVELOPMENT FLOW

Backend API ready

Connect app using Axios

Implement auth

Implement booking

Implement tracking

Add Firebase

Test

Build production with EAS