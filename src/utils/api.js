import axios from "axios";
import { temp_data } from "./temp_data";

export async function fetchGoogleJobs(query){
    // Determine if we're in a production environment
    const isProd = import.meta.env.PROD;
    
    try {
        let response;
        
        if (isProd) {
            // In production, use our Netlify serverless function
            response = await axios.post('/.netlify/functions/job-search', { query });
            
            // Check if we have valid data
            if (response.data && response.data.jobs_results) {
                return response.data.jobs_results;
            }
        } else {
            // In development, use the proxy defined in vite.config.js
            const apiKey = import.meta.env.VITE_SERPAPI_KEY;
            
            // Only proceed with API call if we have a key
            if (!apiKey) {
                console.warn("API key not found, using fallback data");
                return temp_data;
            }
            
            response = await axios.get('/api/search', {
                params: {
                    api_key: apiKey,
                    engine: "google_jobs",
                    google_domain: "google.com",
                    q: query
                }
            });
            
            // Check if we have valid data
            if (response.data && response.data.jobs_results) {
                return response.data.jobs_results;
            }
        }
        
        // If we get here, either there was no data or we're falling back
        return temp_data;
    } catch(err) {
        console.warn("Error fetching jobs, using fallback data");
        return temp_data;
    }
}

