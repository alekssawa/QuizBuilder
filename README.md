# 🧠 Quiz Builder

A full-stack web application to create, view, and manage custom quizzes. Users can add multiple types of questions and view quizzes in detail.

![Tech Stack](https://img.shields.io/badge/Stack-Full--Stack-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-✓-3178C6)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-✓-336791)

---

## 🛠 Tech Stack

### **Backend**
- ![Node.js](https://img.shields.io/badge/Node.js-20.x-green) + ![Express](https://img.shields.io/badge/Express-4.x-lightgrey)
- ![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6)
- ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16.x-336791) (via Prisma ORM)

### **Frontend**
- ![React](https://img.shields.io/badge/React-18.x-61DAFB) + ![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6)
- ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-06B6D4)
- ![Vite](https://img.shields.io/badge/Vite-5.x-646CFF)

---

## 📁 Project Structure
```
QuizBuilder/
├── backend/ # Express backend
│ ├── prisma/ # Database schema & migrations
│ ├── src/
│ │ ├── controllers/ # Route controllers
│ │ ├── routes/ # API routes
│ │ └── server.ts # Entry point
│ └── package.json
├── frontend/ # React frontend
│ ├── src/
│ │ ├── pages/ # Main views (Create, Quizzes, etc.)
│ │ ├── components/ # Reusable UI components
│ │ ├── services/ # API service calls
│ │ └── App.tsx # Root component
│ └── package.json
└── README.md
```

## 🚀 Setup Instructions

### **1️⃣ Backend Setup**

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Set up environment variables
# Create .env file with:
DATABASE_URL="postgresql://user:password@localhost:5432/quizbuilder"
PORT=5000

# Run Prisma migrations
npx prisma migrate dev --name init

# Generate Prisma client
npx prisma generate

# Start development server
npm run dev

The backend will run at: http://localhost:5000
```
### **2️⃣ Frontend Setup**
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Set environment variables
# Create .env file with:
VITE_BACKEND_URL=http://localhost:5000

# Start development server
npm run dev
The frontend will run at: http://localhost:5173
```

## 🔌 API Endpoints

### **Base URL:** `http://localhost:5000`

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| **POST** | `/quizzes` | Create a new quiz | `{ title: string, questions: Question[] }` | `{ id: string, title: string, questions: Question[], createdAt: string }` |
| **GET** | `/quizzes` | Get list of all quizzes | - | `QuizSummary[]` |
| **GET** | `/quizzes/:id` | Get detailed quiz by ID | - | `QuizDetails` |
| **DELETE** | `/quizzes/:id` | Delete a quiz | - | - |

### 3️⃣ Create a Sample Quiz

1. Open your browser at: [http://localhost:5173/create](http://localhost:5173/create)  
2. Enter a **quiz title**.  
3. Add one or more questions:  
   - **Question text** – the text of the question.  
   - **Question type** – choose one of:  
     - `Text` – short text answer  
     - `Single Choice` – select one correct answer  
     - `Multiple Choice` – select multiple correct answers  
   - **Options** – for single/multiple choice questions, enter options separated by commas.  
   - **Answer** – the correct answer(s).  
4. Click **Submit Quiz**.  
5. You can now view all quizzes at: [http://localhost:5173/quizzes](http://localhost:5173/quizzes)  

