# AI Chatbot

A minimal but fully functional AI chatbot with a Node.js and Express backend and a vanilla JavaScript frontend. The application preserves the complete conversation history for the current browser session and routes every AI request through the backend.

## What I Built

The frontend provides a message input, send button, Enter-key submission, conversation display, loading state, and readable error feedback. The backend exposes a health check and a validated `POST /chat` endpoint. Each request sends the full `messages` array to OpenRouter, and the assistant response is appended to the frontend history before the next turn.

## API and Model

**API:** OpenRouter Chat Completions API  
**Model:** `openai/gpt-4o-mini`  
**Request endpoint:** `https://openrouter.ai/api/v1/chat/completions`

**Why backend only:** The API call is made from the backend because an API key embedded in frontend JavaScript can be extracted by anyone through browser DevTools or the Network panel and then used to make unauthorized requests. The key is read from `process.env.OPENROUTER_API_KEY` on the server and is never sent to the browser.

**Fallback provider:** Google Gemini API. Switching providers requires changing the provider base URL to `https://generativelanguage.googleapis.com/v1beta/openai/` and changing the model name to a Gemini model such as `gemini-1.5-flash`; the frontend-to-backend conversation flow remains the same.

## Architecture

```text
User → Frontend → POST /chat → Express backend → OpenRouter API
                                      ↑
                         OPENROUTER_API_KEY in backend/.env only
```

## Environment Variables

Create `backend/.env` locally from the committed template:

```bash
cp backend/.env.example backend/.env
```

Then set a real key in `backend/.env`:

```env
OPENROUTER_API_KEY=your-real-key
PORT=3000
APP_URL=http://localhost:3000
```

The `.env` file is ignored by Git and must never be committed. Only `backend/.env.example` with placeholder values belongs in the repository.

## Running Locally

```bash
cd backend
npm install
npm start
```

In a second terminal, serve the `frontend/` directory with a local static server, such as VS Code Live Server, and open the displayed URL. The local frontend defaults to `http://localhost:3000/chat`. For a separately deployed backend, define `window.CHAT_API_URL` before `script.js` in `frontend/index.html`.

You can verify the backend is running with:

```bash
curl http://localhost:3000/health
```

## Deployment

The backend can be deployed to Render with build command `cd backend && npm install` and start command `cd backend && npm start`. Set `OPENROUTER_API_KEY`, `PORT`, and `APP_URL` in the service environment. Deploy the `frontend/` directory to Netlify or Vercel and set its `window.CHAT_API_URL` value to the deployed backend URL.

## Live Deployment

**Frontend URL:** Pending deployment  
**Backend URL:** Pending deployment

## Pull Request and Demonstration

**GitHub repository:** https://github.com/ijajahmads121/ai-chatbot-challenge-7  
**GitHub PR:** https://github.com/ijajahmads121/ai-chatbot-challenge-7/pull/1  
**Video:** Pending recording and Google Drive upload. Sharing will be set to **Anyone with the link can view**.

## Security Checklist

The frontend contains no API key, no `OPENROUTER_API_KEY` reference, and no direct request to an AI provider. The backend validates the request shape, forwards the full conversation history, reports upstream failures without exposing credentials, and limits JSON request size.
