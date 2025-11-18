# Indian Language Learning Platform with Gemini AI

A comprehensive, AI-powered web application for learning 10 major Indian languages (Hindi, Bengali, Marathi, Telugu, Tamil, Gujarati, Urdu, Kannada, Odia, and Malayalam) with personalized content generation using Google's Gemini AI.

## 🚀 Features

### Core Learning Modules
- **Module 1: Script Learning** - Master the unique script of each language with interactive character practice
- **Module 2: Sentence Building** - Learn common phrases and daily conversations
- **Module 3: Grammar Fundamentals** - Understand essential grammar rules with clear explanations
- **Module 4: Review & Practice** - Reinforce learning with adaptive quizzes and exercises

### AI-Powered Features (Gemini API Integration)
- 🎯 **Dynamic Content Generation** - AI generates custom vocabulary, sentences, and exercises
- 💬 **Conversation Practice** - Chat with AI tutor in your target language with real-time feedback
- 📝 **Grammar Simplification** - Get complex grammar explained in simple terms
- 🎭 **Role-Play Scenarios** - Practice real-world conversations in contextual situations
- 📊 **Adaptive Quizzing** - AI creates personalized quizzes based on your progress
- 📖 **Reading Passages** - Generate custom stories at your comprehension level
- ✍️ **Sentence Correction** - Get instant feedback on your writing with detailed explanations

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for blazing-fast development
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Zustand** for state management
- **Axios** for API calls
- **Lucide React** for icons

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **Google Generative AI** (Gemini API)
- **Bcrypt** for password hashing
- **Express Validator** for input validation

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- Google Gemini API Key ([Get one here](https://makersuite.google.com/app/apikey))

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from example:
```bash
copy .env.example .env
```

4. Edit `.env` and add your configuration:
- Set your `GEMINI_API_KEY`
- Set a secure `JWT_SECRET`
- Configure `MONGODB_URI` if different from default

5. Start MongoDB (if running locally):
```bash
mongod
```

6. Run the development server:
```bash
npm run dev
```

The backend will start on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from example:
```bash
copy .env.example .env
```

4. Start the development server:
```bash
npm run dev
```

The frontend will start on `http://localhost:3000`

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### User Management
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update profile
- `POST /api/user/languages/add` - Add learning language
- `DELETE /api/user/languages/:language` - Remove language

### Language Content
- `GET /api/languages` - Get all available languages
- `GET /api/languages/:language` - Get language content
- `GET /api/languages/:language/module/:moduleNumber` - Get module content

### Gemini AI Features
- `GET /api/gemini/fun-fact/:language` - Get language fun fact
- `POST /api/gemini/character-practice` - Generate character practice
- `POST /api/gemini/roleplay` - Generate roleplay scenario
- `POST /api/gemini/vocabulary` - Generate contextual vocabulary
- `POST /api/gemini/sentence-builder` - Build sentence from keywords
- `POST /api/gemini/correct-sentence` - Correct and explain errors
- `POST /api/gemini/simplify-grammar` - Simplify grammar explanation
- `POST /api/gemini/adaptive-quiz` - Generate adaptive quiz
- `POST /api/gemini/reading-passage` - Generate reading passage
- `POST /api/gemini/conversation` - AI conversation practice

### Progress Tracking
- `GET /api/progress/:language` - Get progress for language
- `PUT /api/progress/:language/module/:moduleNumber` - Update module progress
- `POST /api/progress/:language/quiz` - Submit quiz score
- `POST /api/progress/:language/study-session` - Record study session

## 📁 Project Structure

```
language-learning/
├── backend/
│   ├── src/
│   │   ├── config/          # Configuration files
│   │   ├── models/          # Mongoose models
│   │   ├── routes/          # Express routes
│   │   ├── services/        # Business logic & Gemini service
│   │   ├── middleware/      # Auth & validation middleware
│   │   └── server.ts        # Entry point
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/           # React pages/routes
│   │   │   └── modules/     # Learning module pages
│   │   ├── store/           # Zustand state management
│   │   ├── lib/             # API client & utilities
│   │   ├── App.tsx          # Root component
│   │   └── main.tsx         # Entry point
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
│
└── README.md
```

## 🎨 Key Features Implementation

### 1. Script Learning with AI
- Display vowels, consonants, and numerals for each language
- Click "Generate Custom Words" to get AI-generated practice words
- AI provides pronunciation guides and example usage

### 2. Conversation Practice
- Start a conversation in your target language
- AI responds naturally and provides feedback
- Get corrections and suggestions for improvement

### 3. Adaptive Learning
- AI analyzes your progress and weaknesses
- Generates personalized quizzes targeting your weak areas
- Adjusts difficulty based on your performance

### 4. Grammar Simplification
- Struggling with a grammar concept? Ask AI to simplify it
- Get analogies and multiple examples
- "Explain Like I'm Five" feature for complex topics

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting on API endpoints
- Input validation and sanitization
- CORS protection
- Helmet.js security headers

## 🚧 Development

### Backend Development
```bash
cd backend
npm run dev
```

### Frontend Development
```bash
cd frontend
npm run dev
```

### Build for Production

Backend:
```bash
cd backend
npm run build
npm start
```

Frontend:
```bash
cd frontend
npm run build
npm run preview
```

## 📝 Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRES_IN` - JWT expiration time
- `GEMINI_API_KEY` - Google Gemini API key
- `GEMINI_MODEL` - Gemini model to use (default: gemini-pro)
- `FRONTEND_URL` - Frontend URL for CORS

### Frontend (.env)
- `VITE_API_URL` - Backend API URL

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Google Gemini AI for powering the intelligent features
- Noto Fonts for beautiful Indian script typography
- All contributors and language learners who provide feedback

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Happy Learning! 🎉**

Master Indian languages with the power of AI and unlock new cultural connections!
