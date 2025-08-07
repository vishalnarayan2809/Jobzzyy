// netlify/functions/job-search.js
import axios from 'axios';

export const handler = async function(event, context) {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' })
    };
  }

  try {
    // Parse the JSON body
    const { query } = JSON.parse(event.body);
    
    if (!query) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Query parameter is required' })
      };
    }

    // The API key is stored in environment variables
    const API_KEY = process.env.VITE_SERPAPI_KEY;
    
    if (!API_KEY) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'API key is not configured' })
      };
    }

    // Make request to SerpAPI
    const response = await axios.get('https://serpapi.com/search', {
      params: {
        api_key: API_KEY,
        engine: 'google_jobs',
        google_domain: 'google.com',
        q: query
      }
    });

    // Return the data
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(response.data)
    };
  } catch (error) {
    console.error('Error in job-search function:', error);
    
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        error: 'Internal Server Error',
        message: error.message 
      })
    };
  }
};
