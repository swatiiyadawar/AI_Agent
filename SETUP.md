# 🚀 Quick Setup Guide

## Step 1: Install Dependencies
Already done! ✅

## Step 2: Configure OpenAI API Key

1. Get your API key from: https://platform.openai.com/api-keys

2. Create a `.env.local` file in the project root:
   ```bash
   cp .env.local.example .env.local
   ```

3. Edit `.env.local` and add your key:
   ```env
   OPENAI_API_KEY=sk-your-actual-api-key-here
   ```

## Step 3: Run the Application

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## 🎯 How to Use

1. **Enter your prompt idea** - Start with any rough idea you have
2. **Answer 5 questions** - These help refine your prompt
3. **Choose output style**:
   - 🧠 **Natural Prompt**: Beautiful, human-readable text
   - 🧩 **Structured JSON**: Professional JSON format
4. **Get your refined prompt** - Copy, save, or regenerate!

## 📝 Example Flow

**Initial Idea**: 
"Help me create social media content"

**After Refinement** (Natural Mode):
"You are an expert social media strategist with deep expertise in Instagram content creation for small businesses. Create a 30-day content calendar targeting millennials interested in sustainable fashion. Each post should include engaging captions, relevant hashtags, and optimal posting times. Focus on educational content (40%), inspirational quotes (30%), and product showcases (30%). All content must align with eco-friendly values and encourage user engagement through questions and calls-to-action."

**After Refinement** (Structured Mode):
```json
{
  "goal": "Create a 30-day Instagram content calendar for sustainable fashion brand",
  "context": "Small business targeting millennials interested in eco-friendly fashion",
  "instructions": "Generate daily posts with captions, hashtags, and timing. Mix: 40% educational, 30% inspirational, 30% product showcase",
  "constraints": "Must align with eco-friendly values, encourage engagement",
  "output_format": "Calendar format with date, post type, caption, hashtags, and time"
}
```

## 🎨 Features You'll Love

- ✨ **AI-Powered**: Uses OpenAI GPT-4o-mini for intelligent refinement
- 🎯 **Two Output Modes**: Choose what fits your workflow
- 📋 **Copy & Save**: One-click actions for your prompts
- 🔄 **Regenerate**: Try different variations
- 📱 **Responsive**: Works on all devices
- 🌙 **Dark Mode**: Easy on the eyes

## ❓ Troubleshooting

### API Key Issues
- Make sure your `.env.local` file exists in the project root
- Verify your API key is active at https://platform.openai.com/api-keys
- Restart the dev server after adding the key

### Build Errors
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run dev
```

## 📚 Learn More

- Check out the full README.md for detailed documentation
- Visit the OpenAI Platform for API documentation
- Explore ShadCN UI for component customization

---

**Need help?** Check the console for detailed error messages or review the API endpoint logs.
