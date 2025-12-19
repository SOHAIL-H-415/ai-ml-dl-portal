const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const axios = require('axios');
const cheerio = require('cheerio');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Load Curriculum Data
let curriculum = [];
try {
  const data = fs.readFileSync(path.join(__dirname, 'data', 'curriculum.json'), 'utf8');
  curriculum = JSON.parse(data);
} catch (err) {
  console.error("Error loading curriculum:", err);
}

// --- Gemini Chat Endpoint ---
app.post('/api/chat', async (req, res) => {
  const { message, apiKey } = req.body;
  if (!apiKey) return res.status(400).json({ error: "API Key required" });

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const chat = model.startChat({
      history: [
        {
          role: "user",
          parts: [{ text: "You are an expert AI Tutor for a Computer Science student. You are concise, helpful, and motivating. Keep answers short and relevant to the learning path. Use markdown formatting." }],
        },
        {
          role: "model",
          parts: [{ text: "Understood. I am ready to help you master AI and Engineering." }],
        },
      ],
    });

    const result = await chat.sendMessage(message);
    const response = await result.response;
    const text = response.text();
    res.json({ reply: text });
  } catch (error) {
    console.error("Gemini Error:", error);
    res.status(500).json({ error: "Failed to generate response: " + error.message });
  }
});

// --- LeetCode Stats (GraphQL) ---
app.post('/api/stats/leetcode', async (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ error: "Username required" });

  try {
    const query = `
            query getUserProfile($username: String!) {
                matchedUser(username: $username) {
                    username
                    submitStats: submitStatsGlobal {
                        acSubmissionNum {
                            difficulty
                            count
                        }
                    }
                    profile {
                        ranking
                    }
                }
            }
        `;
    const response = await axios.post('https://leetcode.com/graphql', {
      query,
      variables: { username }
    });

    if (response.data.errors) throw new Error("User not found or API error");

    const data = response.data.data.matchedUser;
    const stats = {
      easy: data.submitStats.acSubmissionNum.find(s => s.difficulty === 'Easy').count,
      medium: data.submitStats.acSubmissionNum.find(s => s.difficulty === 'Medium').count,
      hard: data.submitStats.acSubmissionNum.find(s => s.difficulty === 'Hard').count,
      total: data.submitStats.acSubmissionNum.find(s => s.difficulty === 'All').count,
      ranking: data.profile.ranking
    };
    res.json(stats);
  } catch (error) {
    console.error("LeetCode Error:", error.message);
    res.status(500).json({ error: "Failed to fetch LeetCode stats" });
  }
});

// --- CodeChef Stats (Scraping) ---
app.post('/api/stats/codechef', async (req, res) => {
  const { username } = req.body;
  try {
    const response = await axios.get(`https://www.codechef.com/users/${username}`);
    const $ = cheerio.load(response.data);

    const rating = parseInt($('.rating-number').text()) || 0;
    const globalRank = parseInt($('.rating-ranks strong').first().text()) || 0;
    const stars = $('.rating-star').length || 0;

    res.json({ rating, globalRank, stars });
  } catch (error) {
    console.error("CodeChef Error:", error.message);
    res.json({ rating: "N/A", globalRank: "N/A", stars: 0 });
  }
});

// --- GeeksForGeeks Stats (Scraping) ---
app.post('/api/stats/gfg', async (req, res) => {
  const { username } = req.body;
  try {
    // Attempting to scrape the auth profile page which handles redirects better
    const response = await axios.get(`https://auth.geeksforgeeks.org/user/${username}/`);
    const $ = cheerio.load(response.data);

    // Selectors based on GFG profile cards
    const rank = $('.rankNum').first().text().trim() || "N/A";
    // Need to find problems solved. Usually in a specific tab or summarized. 
    // This is a best effort.
    const problemsSolved = "N/A"; // Hard to parse without rendering JS often

    res.json({ problemsSolved, rank });
  } catch (error) {
    res.json({ problemsSolved: "N/A", rank: "N/A" });
  }
});

// Routes
// Get full curriculum or specific week
app.get('/api/curriculum', (req, res) => {
  res.json(curriculum);
});

app.get('/api/curriculum/:week', (req, res) => {
  const weekId = parseInt(req.params.week);
  const weekData = curriculum.find(w => w.id === weekId);
  if (weekData) res.json(weekData);
  else res.status(404).json({ error: "Week not found" });
});

// Mock User Progress (In-memory for now, or local file)
const progressFile = path.join(__dirname, 'data', 'user_progress.json');
let userProgress = {};
if (fs.existsSync(progressFile)) {
  try {
    userProgress = JSON.parse(fs.readFileSync(progressFile, 'utf8'));
  } catch { }
}

app.get('/api/progress', (req, res) => {
  res.json(userProgress);
});

app.post('/api/progress', (req, res) => {
  // Expected body: { weekId, dayId, completed: boolean }
  const { weekId, dayId, completed } = req.body;
  if (!userProgress[weekId]) userProgress[weekId] = {};
  userProgress[weekId][dayId] = completed;

  // Persist
  fs.writeFileSync(progressFile, JSON.stringify(userProgress, null, 2));
  res.json({ success: true, progress: userProgress });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
