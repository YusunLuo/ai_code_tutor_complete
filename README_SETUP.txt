AI CODE TUTOR — BACKEND SETUP

WHAT IS INCLUDED
- index.html: revised website frontend
- server.js: secure server endpoint that calls DeepSeek
- package.json: backend dependencies and start command
- .env.example: template for the secret API key

IMPORTANT SECURITY
1. The old API key that appeared in the original psp1.txt should be revoked in the DeepSeek account.
2. Create a NEW DeepSeek API key.
3. Never paste the key into index.html or commit a .env file to GitHub.
4. Add DEEPSEEK_API_KEY as a private environment variable in the backend hosting service.

DEPLOYMENT OVERVIEW
A. Publish index.html on the group's existing GitHub Pages repository.
B. Deploy this backend folder to a Node.js hosting service (for example, Render).
   Build command: npm install
   Start command: npm start
   Add environment variable: DEEPSEEK_API_KEY = [the new key]
   Optional environment variable: ALLOWED_ORIGIN = https://yusunluo.github.io
C. After deployment, copy the backend's public URL (for example, https://your-service.onrender.com).
D. In index.html, replace https://YOUR-BACKEND-URL with that exact backend URL, then commit the updated index.html to the group's GitHub Pages repository.
E. Test the website with a small Python example. Confirm that feedback appears. Also test an empty submission.

LOCAL TEST (OPTIONAL)
1. Install Node.js 18 or newer.
2. In this folder, run: npm install
3. Copy .env.example to .env and put your NEW key after DEEPSEEK_API_KEY=.
4. Run: npm start
5. Open http://localhost:3000/health to confirm the server is running.
   The website frontend is hosted separately; for local testing, serve index.html
   with a local static server and set API_BASE_URL to http://localhost:3000.

NOTES
- GitHub Pages hosts static files; it does not run this Node.js backend.
- DeepSeek API usage may incur charges under the account's current pricing and balance.
- The tutor provides suggestions; it does not execute submitted Python code or guarantee correctness.
