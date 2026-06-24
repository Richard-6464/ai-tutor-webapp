# Project 2: AI Full Stack Web App - AI Tutoring Spaces

An Express-powered GenAI web application that provides students with an interactive AI tutoring portal. This application features secure registration and session-based authentication mechanisms, a persistent MongoDB backend handling full profile account maintenance (CRUD), and an optimized server-side handshake with Google's Gemini API.

---

## Features Developed

### 1. User Authentication & Session Security
* **User Registration:** Custom username uniqueness validation check and password baseline length filter (minimum 8 characters).
* **User Authentication:** Login system tracking state using `express-session` cookies across matching views.
* **Route Protection:** Middlewares intercept unauthorized page jumps; users trying to view the dashboard without a valid session are redirected back to the sign-in portal instantly.

### 2. AI Tutoring Integration
* Core prompt interpolation combining a designated subject field and a comprehensive question text area.
* Outgoing API calls targeting Google's optimized `gemini-2.5-flash` content generation pipeline.
* Error handling: Uses asynchronous JavaScript `try/catch` layers to intercept timeout or API configuration glitches gracefully without crashing the server.

### 3. Account Settings (Full CRUD Lifecycle)
* **Create:** Sign-up portal records user documents to the database.
* **Read:** Verification queries cross-examine usernames and passwords upon sign-in requests.
* **Update:** Active users can update account passwords seamlessly inside the settings segment.
* **Delete:** A secure "Danger Zone" module lets users wipe out their account documents permanently, destroying the session cookie immediately after database execution.

### 4. Responsive Frontend Style
* Unified layout structure utilizing a static stylesheet file (`public/stylesheets/style.css`).
* Uniform structural layouts, clean alert containers for errors/success messages, and an adaptable interface that automatically scales cleanly down to mobile screen formats.

---

## Technical Stack & Infrastructure

* **Frontend View Engine:** EJS (Embedded JavaScript Templates)
* **Backend Framework:** Node.js with Express.js
* **Session Handler:** `express-session`
* **HTTP Client Interface:** Axios
* **Database Driver:** Official MongoDB Node.js Driver (`mongodb`)

### Core API Choice
* **API Name:** Google Gemini API
* **Target Model:** `gemini-2.5-flash`

### Database Schema
* **Database Target Name:** `ai_tutor_db`
* **Collection Target Name:** `users`
* **Document Structural Blueprint:**
  ```json
  {
    "_id": "ObjectId(Automatically generated unique document identifier)",
    "username": "string (Unique user handle string)",
    "email": "string (User email contact string)",
    "password": "string (Secure alphanumeric user password)"
  }


## How to Run Locally
Follow the following steps to set up and successfully run the application locally

1. Assuming you have already downloaded the files required for this project (if not please clone the GitHub Repository) all you need to do is run the following command in the associated directory/folder that contains the project. **npm install**

2. From there you must create your own file to house your environment variables in the root folder of the project. From there you will insert your credentials. For example:
    - MongoDB Connection URI string is where ATLAS_URI= "your database connection string" 
    - Google Gemini API Key will be in this format: GEMINI_API_KEY=your_actual_gemini_api_key_here
    - Port number used will be PORT="3000"

3. Now you should be ready to start the server by simply using the command **npm start**

4. Open your browser and type in http://localhost:3000 and from there you take off on your own filling out and asking what you need to ask.