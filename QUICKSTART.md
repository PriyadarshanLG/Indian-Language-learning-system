# 🚀 Quick Start Guide

## Initial Setup

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. MongoDB Setup

**Option A: Local MongoDB**
```bash
# Install MongoDB from https://www.mongodb.com/try/download/community
# Start MongoDB service
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Get connection string
4. Use it in backend/.env as MONGODB_URI

### 3. Get Gemini API Key

1. Visit https://makersuite.google.com/app/apikey
2. Create a new API key
3. Copy the key

### 4. Configure Environment Variables

**Backend (.env):**
```bash
cd backend
copy .env.example .env
# Edit .env and add:
# - Your GEMINI_API_KEY
# - Your JWT_SECRET (any random string)
# - Your MONGODB_URI (if using Atlas)
```

**Frontend (.env):**
```bash
cd frontend
copy .env.example .env
# Default values should work for local development
```

### 5. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend will start on http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend will start on http://localhost:3000

### 6. Access the Application

Open your browser and go to http://localhost:3000

## First Time Use

1. Click "Get Started" or "Sign Up"
2. Create an account with email and password
3. Select your native language
4. Choose a language to learn
5. Start with Module 1!

## Testing Gemini AI Features

Try these features to see AI in action:

1. **Fun Facts**: Click any language to see AI-generated fun facts
2. **Character Practice**: In Module 1, click "Generate Custom Words"
3. **Conversation**: In Module 4, start a chat with the AI tutor
4. **Adaptive Quiz**: Click "Start Quiz" to get personalized questions
5. **Grammar Help**: Click "Ask AI to Simplify" for any grammar topic

## Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify GEMINI_API_KEY is set in .env
- Check if port 5000 is already in use

### Frontend won't connect to backend
- Ensure backend is running on port 5000
- Check VITE_API_URL in frontend/.env

### Gemini API errors
- Verify your API key is correct
- Check if you have API quota remaining
- Ensure you're using a supported model (gemini-pro)

## Next Steps

1. Explore all 10 languages
2. Complete Module 1 for script mastery
3. Use AI conversation practice daily
4. Track your progress on the dashboard
5. Try adaptive quizzes to identify weak areas

**Need help?** Check the full README.md or open an issue on GitHub.

Happy Learning! 🎉
