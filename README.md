<img width="951" height="1013" alt="Screenshot 2025-11-06 183926" src="https://github.com/user-attachments/assets/955ace28-bbbc-4c9e-ae22-93354f3e7cca" />#Image Search MERN Application
<img width="933" height="1016" alt="Screenshot 2025-11-06 184003" src="https://github.com/user-attachments/assets/c67ab312-755a-402e-abcd-ac949aeda677" />

A full-stack **MERN** (MongoDB, Express, React, Node.js) project that allows users to log in via **Google**, **GitHub**, or **Facebook**,
search images using the **Unsplash API**, and view their personal search history and top trending search terms.

---

## Features

✅ OAuth login with Google, GitHub, and Facebook  
✅ Image search via Unsplash API  
✅ Stores user search history in MongoDB  
✅ Displays top searched terms  
✅ Responsive React frontend  
✅ Protected backend API routes  

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-------------|
| **Frontend** | React (Create React App) |
| **Backend** | Node.js + Express |
| **Database** | MongoDB Atlas |
| **Auth** | Passport.js (Google, GitHub, Facebook) |
| **Image Source** | Unsplash API |
| **Environment Variables** | dotenv |
| **Session Handling** | express-session |
| **HTTP Requests** | axios |

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository
git clone https://github.com/<your-username>/image-search-mern.git
cd image-search-mern
2️ Install Dependencies
  Backend:
  bash
  Copy code
  cd server
  npm install
  Frontend:
  bash
  Copy code
  cd ../client
  npm install
3️ Create .env File (in /server)
  Create a file named .env inside your server folder with the following contents:

env
  Copy code
  PORT=5000
  CLIENT_URL=http://localhost:3000
  MONGO_URI=your_mongodb_connection_string
  SESSION_SECRET=your_secret_key

# OAuth credentials
  GOOGLE_CLIENT_ID=your_google_client_id
  GOOGLE_CLIENT_SECRET=your_google_client_secret
  
  GITHUB_CLIENT_ID=your_github_client_id
  GITHUB_CLIENT_SECRET=your_github_client_secret
  
  FACEBOOK_APP_ID=your_facebook_app_id
  FACEBOOK_APP_SECRET=your_facebook_app_secret

# Unsplash API
UNSPLASH_ACCESS_KEY=your_unsplash_access_key
🔑 Get your keys:
Unsplash Developer Account → https://unsplash.com/developers

Google Cloud Console → https://console.cloud.google.com/

GitHub Developer Settings → https://github.com/settings/developers

Facebook Developers → https://developers.facebook.com/

MongoDB Atlas → https://cloud.mongodb.com/

4️ Run the Application
 Start the backend:
  cd server
  npm run dev
 Start the frontend:
  cd client
  npm start

Folder Structure
image-search-mern/
│
├── client/                   # React frontend
│   ├── src/
│   │   ├── api.js            # Axios setup for backend calls
│   │   ├── App.js            # Main React component
│   │   ├── components/       # Reusable components
│   │   │   ├── AuthButtons.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── ImageGrid.jsx
│   │   │   ├── TopSearches.jsx
│   │   │   └── HistoryPanel.jsx
│   └── package.json
│
├── server/                   # Node.js backend
│   ├── app.js                # Express app entry point
│   ├── config/
│   │   └── passport.js       # Passport strategies (Google, GitHub, Facebook)
│   ├── models/
│   │   ├── User.js           # User schema
│   │   └── Search.js         # Search schema
│   ├── routes/
│   │   ├── auth.js           # Authentication routes
│   │   └── api.js            # API endpoints (search, history, top searches)
│   └── package.json
│
└── README.md
