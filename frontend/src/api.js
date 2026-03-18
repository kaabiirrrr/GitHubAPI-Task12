import axios from 'axios';

const BASE_URL = 'http://localhost:3001/api';

/**
 * Fetch a GitHub user profile from the backend.
 * @param {string} username
 * @returns {Promise<Object>} profile data
 */
export const fetchGithubUser = async (username) => {
    const response = await axios.get(`${BASE_URL}/github/${encodeURIComponent(username)}`);
    return response.data;
};
