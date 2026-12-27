# SARATHI

## Firebase Authentication setup

1. Create or select a Firebase project and add a Web app in the Firebase console.
2. In **Authentication → Sign-in method**, enable **Email/Password** and **Google**.
3. Copy `.env.example` to `.env.local` and fill in the web app's `apiKey`, `authDomain`, `projectId`, and `appId`. Add the optional storage bucket and messaging sender ID if supplied by Firebase. Do not commit `.env.local`.
4. Install dependencies and start the app:

   ```sh
   npm install
   npm run dev
   ```

   Restart the development server after changing `.env.local`. For a deployed site, add its hostname to Firebase Authentication's authorized domains.

When Firebase settings are absent, SARATHI continues to show its public features and displays setup guidance on the Login and Registration pages; authentication is not simulated.
