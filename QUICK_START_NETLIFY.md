# 🚀 Deploy to Netlify - Step by Step

## ⚡ Fastest Method: Git Integration

### Step 1: Push Code to GitHub

```bash
git add .
git commit -m "Deployment ready"
git push origin main
```

### Step 2: Connect to Netlify

1. Go to https://app.netlify.com
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **GitHub** (or GitLab/Bitbucket)
4. Authorize Netlify with your account
5. Select your repository
6. Click **"Deploy site"**

✅ **Done!** Netlify will automatically:
- Read `netlify.toml` configuration
- Run `npm run build`
- Deploy to production
- Set up auto-redeploys on every push

### Step 3: Custom Domain (Optional)

1. Go to **Site settings** → **Domain management**
2. Add your custom domain
3. Follow DNS setup instructions

---

## 🖥️ Alternative: Netlify CLI

### Prerequisites
```bash
npm install -g netlify-cli
```

### Deploy

```bash
# Login first (one time)
netlify login

# Then deploy
netlify deploy --prod
```

That's it! Netlify will:
- Detect your Next.js app
- Use `netlify.toml` settings
- Build and deploy automatically

---

## ❌ What NOT to Do

**Don't:** Drag and drop the `.next` folder
- This causes 404 errors
- Netlify won't have routing configuration
- Sites won't work properly

**Don't:** Manually edit build settings in Netlify UI
- `netlify.toml` handles everything automatically
- Manual changes can conflict with the config

---

## ✅ Verify Your Deployment

After deployment:

1. Visit your site URL
2. Click different pages (Home, About, Services, etc.)
3. Check the console for errors
4. Verify API endpoints return 503 (expected for database routes)

All pages should load without 404 errors! ✨

---

## 📱 Advanced: Environment Variables

If you need environment variables:

1. Go to **Site settings** → **Build & deploy** → **Environment**
2. Add your variables:
   ```
   NEXT_PUBLIC_SITE_URL=https://your-domain.netlify.app
   ```
3. Redeploy the site

---

## 🆘 Troubleshooting

**Q: Still getting 404 errors?**
- Make sure you deployed using Git or CLI, not drag-drop
- Check that `netlify.toml` is in your repo root
- Check Netlify build logs for errors

**Q: Build is failing?**
- Check Netlify build logs: Site → Deploys → Click deployment → View build log
- Verify `npm run build` works locally first
- Check Node.js version matches (20+)

**Q: Want to see build logs?**
- Go to your site on Netlify
- Click **Deploys**
- Click the latest deployment
- Click **View build log**

---

## 📚 Need More Help?

- [Netlify Documentation](https://docs.netlify.com)
- [Next.js on Netlify](https://docs.netlify.com/frameworks/next-js/overview/)
- [netlify.toml Reference](https://docs.netlify.com/configure-builds/file-based-configuration/)

---

**You're all set! Your site should now deploy flawlessly to Netlify.** 🎉
