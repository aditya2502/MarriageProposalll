# 🚀 Deploy to GitHub - Step by Step Guide

## Prerequisites

1. **Install Git**: Download from https://git-scm.com/downloads
2. **Create GitHub Account**: Sign up at https://github.com (if you don't have one)

---

## Method 1: Using GitHub Desktop (Easiest)

### Step 1: Install GitHub Desktop
- Download: https://desktop.github.com/
- Install and sign in with your GitHub account

### Step 2: Publish Repository
1. Open GitHub Desktop
2. Click "File" → "Add Local Repository"
3. Browse to the `valentine-day-special` folder
4. Click "Publish repository"
5. Choose a name (e.g., "marriage-proposal-cutu")
6. Make it **Private** (recommended) or Public
7. Click "Publish Repository"

**Done!** Your code is now on GitHub! 🎉

---

## Method 2: Using Command Line

### Step 1: Install Git
Download and install from: https://git-scm.com/downloads

### Step 2: Open Command Prompt
Navigate to the `valentine-day-special` folder:
```bash
cd C:\Valantine\valentine-day-special
```

### Step 3: Initialize Git Repository
```bash
git init
```

### Step 4: Add All Files
```bash
git add .
```

### Step 5: Create First Commit
```bash
git commit -m "Initial commit: Marriage proposal for Cutu"
```

### Step 6: Create Repository on GitHub
1. Go to https://github.com/new
2. Repository name: `marriage-proposal-cutu` (or any name you like)
3. Choose **Private** (recommended) or Public
4. **Don't** initialize with README (we already have files)
5. Click "Create repository"

### Step 7: Connect and Push
GitHub will show you commands. Use these:
```bash
git remote add origin https://github.com/YOUR_USERNAME/marriage-proposal-cutu.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## Method 3: Using GitHub Web Interface

### Step 1: Create Repository on GitHub
1. Go to https://github.com/new
2. Name it: `marriage-proposal-cutu`
3. Make it **Private**
4. Click "Create repository"

### Step 2: Upload Files
1. On the repository page, click "uploading an existing file"
2. Drag and drop all files from `valentine-day-special` folder
3. **Exclude**: `node_modules`, `dist`, `build` folders
4. Click "Commit changes"

**Done!** ✅

---

## Enable GitHub Pages (Make it Viewable Online)

### Option 1: Automatic Deployment
1. Go to your repository on GitHub
2. Click "Settings" tab
3. Scroll to "Pages" section
4. Under "Source", select "Deploy from a branch"
5. Choose "main" branch and "/ (root)" folder
6. Click "Save"
7. Wait a few minutes, then visit: `https://YOUR_USERNAME.github.io/marriage-proposal-cutu`

### Option 2: Manual Deployment
The `index.html` works standalone, so you can:
- Share the GitHub repository link
- Or use GitHub Pages (Option 1 above)

---

## Share Your Repository

### Private Repository:
- Only you (and people you invite) can see it
- Share the link: `https://github.com/YOUR_USERNAME/marriage-proposal-cutu`
- They need to be added as collaborators

### Public Repository:
- Anyone can see it
- Share the link: `https://github.com/YOUR_USERNAME/marriage-proposal-cutu`
- Or use GitHub Pages for a live website

---

## Quick Commands Reference

```bash
# Initialize repository
git init

# Add all files
git add .

# Commit changes
git commit -m "Your message here"

# Add remote (first time only)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Push to GitHub
git push -u origin main

# Update existing repository
git add .
git commit -m "Update message"
git push
```

---

## Troubleshooting

**Problem:** "git is not recognized"
- **Solution:** Install Git from https://git-scm.com/downloads

**Problem:** "Permission denied"
- **Solution:** You need to authenticate. Use GitHub Desktop or set up SSH keys

**Problem:** "Repository not found"
- **Solution:** Make sure you created the repository on GitHub first

**Problem:** Files too large
- **Solution:** Make sure `node_modules` and `dist` are in `.gitignore`

---

## Recommended: Make Repository Private

For a personal marriage proposal:
- ✅ Make it **Private** on GitHub
- ✅ Only share with specific people
- ✅ Or use GitHub Pages for a public link

---

Made with ❤️ for Cutu
