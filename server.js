require('dotenv').config(); // Load environment variables from .env file
const express = require('express');
const path = require('path');
const OpenAI = require('openai'); // Correct way to import for openai@^4.0.0

const app = express();
const PORT = process.env.PORT || 3000; // Use port from environment variable or default to 3000

// Initialize OpenAI with your API key
// Ensure OPENAI_API_KEY is defined in your .env file
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

// Middleware to parse JSON bodies
app.use(express.json());

// Serve static files (HTML, CSS, JS) from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Chatbot API endpoint
app.post('/api/chatbot', async (req, res) => {
    const userMessage = req.body.message;

    if (!userMessage) {
        return res.status(400).json({ error: 'Message is required.' });
    }

    try {
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo", // You can try "gpt-4" if you have access and it's cost-effective
            messages: [{ role: "user", content: userMessage }],
            max_tokens: 150,
        });

        const botMessage = completion.choices[0].message.content;
        res.json({ reply: botMessage });

    } catch (error) {
        console.error('Error communicating with OpenAI API:', error.response ? error.response.data : error.message);
        res.status(500).json({ error: 'Failed to get a response from the chatbot.' });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});