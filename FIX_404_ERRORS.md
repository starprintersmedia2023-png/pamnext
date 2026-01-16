# 🔧 Fix: Page Not Found (404) Error on Netlify

If you're seeing 404 errors on Netlify, you've likely deployed incorrectly. Here's how to fix it.

## Problem

You got a 404 error when trying to access pages on your Netlify site.

**Common causes:**
- Dragged only the `.next` folder without configuration
- Missing `netlify.toml` file
- Netlify doesn't know how to handle Next.js routing

## Solution

### Step 1: Delete Your Current Netlify Site (if needed)

If your site is already deployed with the wrong setup:

1. Go to [Netlify Dashboard](https://app.netlify.com)
2. Go to **Site settings** → **Danger zone** → **Delete this site**
3. Confirm deletion

### Step 2: Re-deploy Using Git (Recommended)

1. Make sure your code is pushed to GitHub:
   ```bash
   git add .
   git commit -m "Fix deployment configuration"
   git push origin main
   ```

2. Go to [Netlify](https://netlify.com)
3. Click **"New site from Git"**
4. Select your repository
5. **Netlify automatically detects your Next.js app**
   - It will use `netlify.toml` automatically
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click **"Deploy site"**

✅ Your site should now work correctly!

### Step 3 (Alternative): Deploy with CLI

If you prefer not to use Git:

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Login:
   ```bash
   netlify login
   ```

3. Deploy:
   ```bash
   netlify deploy --prod
   ```

✅ The CLI will automatically use your `netlify.toml` config!

## What Was Fixed

The `netlify.toml` file now:
- ✅ Configures Next.js builds correctly
- ✅ Sets the correct publish directory (`.next`)
- ✅ Enables proper routing (no more 404s)
- ✅ Configures server functions for API routes
- ✅ Sets cache headers for performance

## Verify It's Fixed

After deploying:

1. Visit your site's main URL
2. Click around different pages
3. Try accessing `/contact`, `/about`, `/services`
4. All pages should load without 404 errors

If you still see 404s:
- Check your Netlify deploy logs for errors
- Make sure you pushed the latest code with `netlify.toml`
- Try clearing your browser cache

## Support

For more help:
- [Netlify Next.js Documentation](https://docs.netlify.com/frameworks/next-js/overview/)
- [Netlify Build Logs](https://app.netlify.com) - Click your site → Deploys → View deploy logs

---

**Key Takeaway:** Always deploy using Git integration or the CLI. Don't drag & drop folders!
