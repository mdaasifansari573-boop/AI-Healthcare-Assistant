# ApexHealth AI — React + Express + PostgreSQL

ApexHealth AI is a healthcare web application with a React/Vite interface and a single Express API. The API handles user registration and login (PostgreSQL, bcrypt, JWT) and an AI symptom chat powered by the Groq API. The AI chat is available only to logged-in users.

## Project structure
- `src/` — React frontend and individual healthcare pages
- `src/pages/SymptomChecker.jsx` — AI chat symptom checker
- `src/pages/ProgressReport.jsx` — development progress summary
- `server/` — Express backend (authentication and AI chat API)
- `server/routes/authRoutes.js` — register and login routes
- `server/routes/aiRoutes.js` — AI chat route (Groq)
- `server/config/systemPrompt.js` — safety system prompt for the AI assistant
- `server/database.sql` — PostgreSQL users table setup
- `server/.env.example` — environment variable template

## Requirements
- Node.js LTS
- PostgreSQL Server and pgAdmin (or another PostgreSQL client)
- A Groq API key (https://console.groq.com)

## 1. Create the database
1. Open pgAdmin (or `psql`) and connect to your local PostgreSQL server.
2. Create the database:
   ```sql
   CREATE DATABASE apexhealth;
   ```
3. Connect to the `apexhealth` database and run the script in `server/database.sql`. It creates the `users` table.

## 2. Configure the backend
Open a terminal in the `server` folder and run:
```bash
npm install
```
Copy `.env.example` to a new file named `.env`. Put your own PostgreSQL password in `DB_PASSWORD`, your Groq key in `GROQ_API_KEY`, and create a long random value for `JWT_SECRET`.

```env
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=YOUR_POSTGRESQL_PASSWORD
DB_NAME=apexhealth
JWT_SECRET=PUT_A_LONG_RANDOM_SECRET_HERE
GROQ_API_KEY=YOUR_GROQ_API_KEY
```
Do not upload or share your `.env` file. It contains private credentials.

Start the backend:
```bash
npm run dev
```
The terminal should show `PostgreSQL Connected Successfully!` and `Server running on port 5000`.

## 3. Start the frontend
Open a second terminal in the project root (`apexhealth-react`) and run:
```bash
npm install
npm run dev
```
Open the Vite URL, usually `http://localhost:5173`.

## 4. Test the application
1. Open `/signup` and create an account.
2. Open `/login` and sign in with that account.
3. Open the **Symptom Checker** page and describe a symptom. The AI should ask follow-up questions and remember earlier messages.
4. User details are stored in PostgreSQL. Passwords are stored as bcrypt hashes.
5. The login API returns a JWT token (valid for 1 day), stored in browser local storage for the demo session. If the token is missing or expired, the app redirects to the login page.

## API endpoints
- `POST /api/auth/register` — create a user
- `POST /api/auth/login` — authenticate a user and return a JWT
- `GET /api/protected` — example JWT-protected endpoint
- `POST /api/ai-chat` — AI symptom chat (JWT required). Body: `{ "message": "...", "history": [{ "role": "user|assistant", "content": "..." }] }`

## Notes
- The login system and the AI symptom chat are fully functional. The other healthcare pages (Drug Checker, Vitals, Image Review, Metrics, Activity Log) retain their sample/demo data.
- The Metrics page values are placeholders, not measured results.
- The AI assistant gives general health information only. It is not clinically validated and does not replace professional medical advice, diagnosis or treatment.
- The progress report is an implementation checklist, not a clinical validation report.
- Existing MongoDB data is not automatically migrated. This version uses a new PostgreSQL users table; export and migrate old accounts separately if needed.