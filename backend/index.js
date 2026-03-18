require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// GitHub API route
app.get('/api/github/:username', async (req, res) => {
  const { username } = req.params;

  try {
    const headers = {
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'github-user-search-app',
    };

    // Use token if available to avoid rate limiting
    if (process.env.GITHUB_TOKEN) {
      headers['Authorization'] = `token ${process.env.GITHUB_TOKEN}`;
    }

    const response = await axios.get(
      `https://api.github.com/users/${username}`,
      { headers }
    );

    const data = response.data;

    const profile = {
      name: data.name || null,
      username: data.login,
      bio: data.bio || null,
      avatar: data.avatar_url,
      followers: data.followers,
      following: data.following,
      publicRepos: data.public_repos,
      profileUrl: data.html_url,
      created_at: data.created_at,
    };

    res.json({ success: true, data: profile });
  } catch (error) {
    if (error.response) {
      const status = error.response.status;
      if (status === 404) {
        return res.status(404).json({
          success: false,
          message: `GitHub user "${username}" not found.`,
        });
      }
      if (status === 403) {
        return res.status(403).json({
          success: false,
          message: 'GitHub API rate limit exceeded. Try again later or add a GitHub token.',
        });
      }
      return res.status(status).json({
        success: false,
        message: error.response.data.message || 'GitHub API error.',
      });
    }

    console.error('Server error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Internal server error. Please try again.',
    });
  }
});

// Root health check
app.get('/', (req, res) => {
  res.json({ status: 'GitHub User Search API is running.' });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
