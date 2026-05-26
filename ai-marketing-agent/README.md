# AI Marketing Agent

An AI-powered Marketing Assistant that helps brands generate marketing content using product images and brand details.

---

# Features

## Product Upload
- Upload product image
- Enter brand name
- Enter product description
- Enter target audience

## AI Product Analysis
- Product category detection
- Brand tone analysis
- Audience insights
- Platform recommendations

## AI Content Generator
- Instagram captions
- Ad copy
- Hooks
- CTA suggestions
- Hashtags

## AI Creative Suggestions
- Reel ideas
- Carousel ideas
- Campaign suggestions

## Dashboard
- Generated marketing content
- Marketing insights
- AI-generated ideas

---

# Tech Stack

## Frontend
- React.js
- Vite
- CSS

## Backend
- Node.js
- Express.js

## Database
- MongoDB

## AI Integration
- Google Gemini API

---

# Folder Structure

```bash
ai-marketing-agent/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProductForm.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── Navbar.jsx
│   │   │
│   │   ├── pages/
│   │   │   └── Home.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│
├── server/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── marketingController.js
│   │
│   ├── middleware/
│   │   ├── errorMiddleware.js
│   │   └── uploadMiddleware.js
│   │
│   ├── models/
│   │   └── ContentModel.js
│   │
│   ├── routes/
│   │   └── marketingRoutes.js
│   │
│   ├── services/
│   │   ├── openaiService.js
│   │   └── promptService.js
│   │
│   ├── uploads/
│   ├── .env
│   ├── app.js
│   ├── server.js
│   └── package.json
```

---

# Installation

## Clone Repository

```bash
git clone <repository-link>
```

---

# Frontend Setup

```bash
cd client
npm install
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# Backend Setup

```bash
cd server
npm install
node server.js
```

Backend runs on:
bash
http://localhost:5000



# Environment Variables

env
PORT=5000

MONGO_URI=your_mongodb_connection_string

GEMINI_API_KEY=your_gemini_api_key


# AI Workflow

text
User Uploads Product Image
            ↓
Enter Brand Details
            ↓
Frontend Sends Data To Backend
            ↓
Backend Generates Prompt
            ↓
Gemini API Processes Prompt
            ↓
Generated Marketing Content Returned
            ↓
Dashboard Displays Results


# Future Improvements

- User authentication
- Content history
- Download generated content
- Multi-platform content generation
- AI image analysis
- Social media scheduling
- Deployment using Vercel/Render


# Author

Harsha Vardhan
