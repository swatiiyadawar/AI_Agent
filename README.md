# 🧠 Prompt Refinement Assistant

A premium, AI-powered tool built with **Next.js** and **ShadCN UI** that transforms raw prompt ideas into world-class, refined prompts. Choose between elegant natural language prompts or structured JSON formats optimized for real-world AI usage.

![Next.js](https://img.shields.io/badge/Next.js-15.5-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4-green?logo=openai)

## ✨ Features

### 🎯 Dual Output Modes

- **🧠 Natural Prompt Mode**: Generates sophisticated, human-readable prompts with elegant phrasing and natural flow. Perfect for ChatGPT, Claude, and other conversational AI models.

- **🧩 Structured JSON Mode**: Creates well-formatted JSON prompts with clearly defined sections:
  ```json
  {
    "goal": "Clear objective statement",
    "context": "Relevant background information",
    "instructions": "Step-by-step guidance",
    "constraints": "Limitations and requirements",
    "output_format": "Desired response structure"
  }
  ```

### 🔄 Multi-Step Refinement Process

1. **Initial Idea**: Enter your raw prompt concept
2. **Clarifying Questions**: Answer 5 targeted questions to refine your needs
3. **Choose Output Style**: Select between Natural or Structured JSON format
4. **Refined Prompt**: Get a premium, AI-optimized prompt ready to use

### 🎨 Premium UI/UX

- Clean, modern interface built with ShadCN UI components
- Responsive design that works beautifully on all devices
- Visual progress indicators and smooth transitions
- Dark mode support out of the box

### 🚀 Powerful Actions

- **Copy to Clipboard**: One-click copy for instant use
- **Download**: Save prompts as `.txt` or `.json` files
- **Regenerate**: Try different variations
- **Edit Answers**: Go back and refine your inputs

## 🛠️ Tech Stack

- **Framework**: [Next.js 15.5](https://nextjs.org/) with App Router
- **UI Library**: [ShadCN UI](https://ui.shadcn.com/) (Radix UI + Tailwind CSS)
- **AI Integration**: [OpenAI API](https://platform.openai.com/) (GPT-4o-mini)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4

## 📦 Getting Started

### Prerequisites

- Node.js 20+ installed
- An OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd AI_Agent
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.local.example .env.local
   ```
   
   Then edit `.env.local` and add your OpenAI API key:
   ```env
   OPENAI_API_KEY=sk-your-actual-api-key-here
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Usage Guide

### Creating a Natural Prompt

1. Enter your initial prompt idea (e.g., "Create a marketing campaign for eco-friendly products")
2. Answer the 5 clarifying questions about your goal, audience, context, constraints, and format
3. Select **"🧠 Natural Prompt"** mode
4. Click **"Generate Prompt"** and get a beautifully crafted, human-readable prompt
5. Copy, save, or regenerate as needed

### Creating a Structured JSON Prompt

1. Follow the same initial steps as above
2. Select **"🧩 Structured JSON"** mode instead
3. Get a professionally formatted JSON object with all sections populated
4. Perfect for API integration, programmatic use, or structured workflows

## 📁 Project Structure

```
AI_Agent/
├── app/
│   ├── api/
│   │   └── refinePrompt/
│   │       └── route.ts          # OpenAI API endpoint
│   ├── dashboard/
│   │   └── page.tsx               # Main dashboard page
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Home page
│   └── globals.css                # Global styles
├── components/
│   ├── prompt-refinement-assistant.tsx  # Main component
│   ├── app-sidebar.tsx            # Sidebar navigation
│   └── ui/                        # ShadCN UI components
├── lib/
│   └── utils.ts                   # Utility functions
└── public/                        # Static assets
```

## 🔑 API Endpoint

### `POST /api/refinePrompt`

**Request Body**:
```json
{
  "rawIdea": "Your initial prompt idea",
  "answers": {
    "What is the primary goal...": "Your answer",
    "Who is the target audience...": "Your answer",
    ...
  },
  "mode": "natural" | "structured"
}
```

**Response**:
```json
{
  "success": true,
  "refinedPrompt": "The refined prompt content...",
  "mode": "natural",
  "timestamp": "2025-11-13T..."
}
```

## 🎨 Customization

### Modify Clarifying Questions

Edit the `CLARIFYING_QUESTIONS` array in `components/prompt-refinement-assistant.tsx`:

```typescript
const CLARIFYING_QUESTIONS = [
  "Your custom question 1?",
  "Your custom question 2?",
  // Add more questions...
];
```

### Adjust AI Behavior

Modify the system prompts in `app/api/refinePrompt/route.ts` to change how the AI generates prompts.

### Style Customization

The app uses Tailwind CSS v4. Customize colors and themes in `app/globals.css`.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add `OPENAI_API_KEY` to Environment Variables in Vercel dashboard
4. Deploy!

### Environment Variables for Production

Make sure to set these in your hosting platform:
- `OPENAI_API_KEY`: Your OpenAI API key

## 🧪 Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📝 Prompt Types Explained

### Natural Prompt
Best for:
- ChatGPT and Claude conversations
- Human-readable instructions
- Creative and nuanced tasks
- Quick copy-paste usage

**Example Output**:
> "You are an expert marketing strategist specializing in eco-friendly products. Create a comprehensive marketing campaign that appeals to environmentally conscious millennials aged 25-40..."

### Structured JSON Prompt
Best for:
- API integrations
- Programmatic workflows
- Systematic processing
- Clear, segmented instructions

**Example Output**:
```json
{
  "goal": "Create a comprehensive eco-friendly product marketing campaign",
  "context": "Target audience: environmentally conscious millennials...",
  "instructions": "1. Analyze target demographics...",
  "constraints": "Budget: $50k, Timeline: 3 months...",
  "output_format": "Detailed campaign plan with metrics..."
}
```

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [ShadCN UI](https://ui.shadcn.com/)
- Powered by [OpenAI](https://openai.com/)

---

**Made with ❤️ for better AI prompts**
