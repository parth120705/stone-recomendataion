# GemWise – Gemstone Recommendation App

GemWise is a simple, premium, and functional web application that recommends gemstones based on user inputs such as Name, Zodiac Sign, primary Goal, and Personality Type. It utilizes a matching algorithm running on an Express backend and renders a glassmorphic dark-themed UI on the frontend.

## Features

- **Home Page**: A beautiful, landing screen with title, description, and the gemstone matcher questionnaire.
- **Form Validation**: Clean front-end validation ensuring inputs are complete before submission.
- **Matching Algorithm**: Matches user characteristics against a curated list of 10 gemstones:
  - Matching Zodiac Sign: **+3 Points**
  - Matching Personality Trait: **+2 Points**
  - Matching Primary Goal: **+3 Points**
- **Results View**: Displays the top 3 recommended gemstones with custom high-resolution gem imagery, descriptions, color tags, and a visual representation of the alignment score.
- **Responsive & Premium UI**: Styling built using Tailwind CSS v4, dark mode with custom radial purple-indigo gradients, micro-animations on cards, and custom scrollbar styles.

---

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS v4
- **Backend**: Express.js
- **Assets**: Custom gemstone images generated via diffusion models
- **Database**: None (uses a static JSON-style module array)

---

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (v16+ recommended).

### Setup and Running

1. **Clone the repository** (or navigate to the workspace directory).

2. **Start the Backend Server**:
   ```bash
   cd backend
   npm install
   npm start
   ```
   The backend server will run on `http://localhost:5000`.

3. **Start the Frontend Development Server**:
   Open a new terminal window/tab:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`. Open this URL in your web browser.

---

## API Endpoints

### 1. Get All Gemstones
* **Endpoint**: `GET /api/gemstones`
* **Description**: Returns the complete list of 10 supported gemstones.
* **Response**:
  ```json
  [
    {
      "name": "Ruby",
      "color": "Deep Crimson Red",
      "benefits": "...",
      "zodiacSigns": ["Leo", "Aries", "Scorpio", "Cancer"],
      "personalityTraits": ["Ambitious", "Creative"],
      "goals": ["Career", "Wealth", "Love"],
      "image": "/images/ruby.png"
    },
    ...
  ]
  ```

### 2. Get Recommendations
* **Endpoint**: `POST /api/recommend`
* **Description**: Matches user inputs against the gemstone database and returns the top 3 alignment results.
* **Headers**: `Content-Type: application/json`
* **Payload**:
  ```json
  {
    "zodiacSign": "Leo",
    "personality": "Ambitious",
    "goal": "Career"
  }
  ```
* **Response**:
  ```json
  {
    "recommendations": [
      {
        "name": "Ruby",
        "color": "Deep Crimson Red",
        "benefits": "...",
        "zodiacSigns": ["Leo", "Aries", "Scorpio", "Cancer"],
        "personalityTraits": ["Ambitious", "Creative"],
        "goals": ["Career", "Wealth", "Love"],
        "image": "/images/ruby.png",
        "score": 8
      },
      ...
    ]
  }
  ```
