# KALNET AI Study Explainer

A student-focused AI-powered web application that generates instant, easy-to-understand explanations for any study topic.

## Project Description

Students often struggle to find simple explanations when encountering unfamiliar topics. This tool solves that problem — a student types in any topic (e.g. "Photosynthesis", "Newton's Laws", "Binary Search") and the AI instantly returns a clear, student-friendly explanation.

Built as part of the KALNET internship program.

## Features

- 📚 Topic input with example suggestions
- 🤖 AI-generated explanations via Gemini API
- ⚡ Loading state while AI generates the response
- ❌ Error handling for empty input and API failures
- 📋 Copy explanation to clipboard
- 📱 Fully responsive design

## How AI API Was Used

This project uses the **Google Gemini API** (free tier) to generate explanations.

**Endpoint used:** `gemini-2.0-flash` via `POST /v1beta/models/gemini-2.0-flash:generateContent`

**How it works:**
1. The user enters a study topic on the frontend
2. The frontend sends a `POST /api/explain` request to the Next.js API route
3. The API route constructs a prompt: *"Explain the topic '[TOPIC]' in simple terms suitable for a student..."*
4. The Gemini API returns a generated explanation
5. The explanation is displayed in a clean card on the page

The AI prompt is carefully crafted to:
- Return a one-sentence definition first
- Use plain, jargon-free language
- Include real-world examples or analogies
- Explain why the topic matters

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Google Gemini API** (free tier)
- **Vercel** (deployment)

## Project Structure

```
app/
├── page.tsx              # Main page (UI)
├── layout.tsx            # Root layout
├── globals.css           # Global styles
└── api/
    └── explain/
        └── route.ts      # POST /api/explain endpoint

components/
├── TopicInput.tsx         # Input field + example chips + submit button
└── ExplanationCard.tsx    # Displays the AI explanation

lib/
└── aiClient.ts           # Gemini API integration
```

## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/kalnet-ai-explainer.git
cd kalnet-ai-explainer
```

### 2. Install dependencies
```bash
npm install
```

### 3. Get a free Gemini API key
- Go to [https://aistudio.google.com/apikey](https://aistudio.google.com/apikey)
- Sign in with your Google account
- Click **Create API Key**
- Copy the key

### 4. Set up environment variables
```bash
cp .env.local.example .env.local
```
Open `.env.local` and replace `your_gemini_api_key_here` with your actual API key:
```
GEMINI_API_KEY=AIza...your_key_here
```

### 5. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment to Vercel

1. Push the project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **Add New Project** → import your GitHub repo
4. Under **Environment Variables**, add:
   - Key: `GEMINI_API_KEY`
   - Value: your Gemini API key
5. Click **Deploy**

Your app will be live at `https://your-project.vercel.app`

## API Reference

### POST /api/explain

**Request body:**
```json
{
  "topic": "photosynthesis"
}
```

**Success response (200):**
```json
{
  "explanation": "Photosynthesis is the process by which plants make their own food..."
}
```

**Error response (400):**
```json
{
  "error": "Please enter a topic to continue."
}
```

---

Built with ❤️ for the KALNET Internship Program
