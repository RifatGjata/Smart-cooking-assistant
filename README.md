# Smart Cooking Assistant

Smart Cooking Assistant is a full-stack web app that helps users:
- add recipes
- view saved recipes
- get recipe suggestions based on ingredients
- generate recipes using AI

## Tech Stack
- Frontend: React
- Backend: Node.js, Express
- Database: MongoDB
- AI: OpenAI API

## Features
- Add custom recipes
- View all recipes
- Delete recipes
- Suggest recipes from ingredients
- Generate AI recipes and save them

## Project Structure
smart-cooking-assistant/
  backend/
  frontend/

## Setup
### Backend
cd backend
npm install
create .env
npm start

### Frontend
cd frontend
npm install
npm start

## Environment Variables
Create `backend/.env` with:
MONGO_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key
PORT=5000