# Deployment Guide for Jobzy

This guide covers two methods for deploying your React Job Listing application: automated GitHub deployments and manual deployments via Netlify CLI.

## Method 1: Automated GitHub Deployments

1. Push your changes to GitHub:
   ```bash
   git add .
   git commit -m "Your commit message"
   git push origin main
   ```

2. Netlify will automatically detect changes and start a new build.

3. If you encounter build issues:
   - Check the Netlify logs at: https://app.netlify.com/projects/jobzyyy/deploys
   - Make sure your `netlify.toml` file is correctly configured
   - Ensure all dependencies are properly specified in package.json

## Method 2: Manual Deployment via Netlify CLI (Recommended)

### First-time Setup

1. Install the Netlify CLI globally:
   ```bash
   npm install -g netlify-cli
   ```

2. Login to Netlify:
   ```bash
   netlify login
   ```

3. Link your local project to your Netlify site:
   ```bash
   netlify link
   ```

### For Each Deployment

1. Build your project locally:
   ```bash
   npm run build
   ```

2. Deploy directly to Netlify:
   ```bash
   netlify deploy --prod --dir=dist
   ```

### Troubleshooting

If you encounter 404 errors after deployment:

1. Make sure you have a `_redirects` file in your `public` folder with:
   ```
   /* /index.html 200
   ```

2. Verify your `netlify.toml` has:
   ```toml
   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

3. Check your site settings in the Netlify dashboard to ensure the build settings are correct.

## Useful Netlify Commands

- `netlify status` - Check your account and site status
- `netlify sites` - List your Netlify sites
- `netlify open` - Open your Netlify site dashboard
- `netlify deploy --prod --dir=dist` - Deploy to production
- `netlify deploy --dir=dist` - Create a draft deploy for testing

For more information, visit [Netlify CLI documentation](https://docs.netlify.com/cli/get-started/).
