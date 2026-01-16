# Netlify Deployment Guide

This guide explains how to manually deploy your Next.js application to Netlify.

## Prerequisites

- Netlify account (sign up at https://netlify.com)
- Node.js v20 or higher installed
- Build output ready (see `Build Locally` section below)

## Build Locally

The application has been fully prepared for Netlify deployment without any database dependencies.

### Steps:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the build:**
   ```bash
   npm run build
   ```

   The build output will be generated in the `.next` folder.

3. **Verify the build:**
   ```bash
   npm start
   ```
   Your app should run locally at `http://localhost:3000`

## Manual Deployment to Netlify

### ⚠️ IMPORTANT: Don't Just Drop the .next Folder!

Simply dragging the `.next` folder will cause 404 errors because Netlify won't know how to handle Next.js routing. Use one of the methods below instead.

### Option 1: Deploy with Git Integration (RECOMMENDED) ⭐

This is the easiest and most reliable method:

1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [Netlify](https://netlify.com) and click **"New site from Git"**
3. Choose your repository
4. Netlify will automatically detect your Next.js app and use the `netlify.toml` config
5. Click **"Deploy site"**
6. Your site will be live and automatically redeploy on every push

**That's it!** Netlify handles everything automatically.

### Option 2: Deploy Using Netlify CLI

If you prefer command-line deployment:

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify:**
   ```bash
   netlify login
   ```

3. **Deploy:**
   ```bash
   netlify deploy --prod
   ```
   
   Netlify will automatically:
   - Run the build command from `netlify.toml`
   - Use the correct publish directory (`.next`)
   - Configure routing properly

4. Your site will be deployed and you'll receive a production URL

### Option 3: Manual Deployment (Advanced)

Only use this if you know what you're doing:

1. Build locally:
   ```bash
   npm run build
   ```

2. Get all necessary files:
   ```bash
   # Copy these to your deployment:
   .next/
   public/
   package.json
   netlify.toml
   ```

3. Deploy on Netlify using the CLI or Git method above

## Configuration File

A `netlify.toml` file has been included in your project. This file:
- Tells Netlify how to build your Next.js app
- Configures proper routing to prevent 404 errors
- Sets up cache headers for optimal performance
- Specifies the correct publish directory

**Do not modify this file unless you know what you're doing.**

## Notes

- **Database functionality** is currently disabled. API endpoints that required database access return a 503 Service Unavailable response
- The application is fully functional as a static/content site
- All pages are pre-rendered for fast loading
- No server-side database is required for deployment

## Troubleshooting

**Build fails on Netlify but works locally:**
- Check Node.js version: Netlify uses Node v20+ by default
- Clear `.next` folder and rebuild: `rm -rf .next && npm run build`
- Check Netlify build logs for specific errors

**Custom domain:**
1. Go to **Site settings** → **Domain management**
2. Add your custom domain
3. Update your domain's DNS settings to point to Netlify

## Support

For more information, visit:
- [Netlify Documentation](https://docs.netlify.com)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)
