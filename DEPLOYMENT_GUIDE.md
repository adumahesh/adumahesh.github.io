# How to Deploy Your Portfolio to GitHub Pages

GitHub Pages is a free service that lets you host static websites directly from a GitHub repository.

## Prerequisites
- A GitHub account ([Sign up here](https://github.com/signup))
- Git installed on your computer (You likely have this)

## Step 1: Create a Repository on GitHub
1. Go to [github.com/new](https://github.com/new).
2. **Repository name**: `my-portfolio` (or whatever you like).
   - *Tip*: If you name it `yourusername.github.io`, it will be available at that exact URL!
3. **Public/Private**: Choose **Public** (Free GitHub Pages requires public for standard accounts, or Pro for private).
4. **Initialize this repository with**: Leave all unchecked.
5. Click **Create repository**.

## Step 2: Push Your Code (Terminal)
Open your terminal to this project folder (`/Users/adu/.gemini/antigravity/scratch/mech_portfolio`) and run these commands one by one:

```bash
# 1. Initialize Git
git init

# 2. Add all files
git add .

# 3. Commit files
git commit -m "Initial portfolio release"

# 4. Rename branch to main
git branch -M main

# 5. Link to your new GitHub repo
# REPLACE 'YOUR_USERNAME' and 'REPO_NAME' with your actual details!
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# 6. Push to GitHub
git push -u origin main
```

## Step 3: Enable GitHub Pages
1. Go to your repository on GitHub.
2. Click **Settings** (tab at the top).
3. On the left sidebar, scroll down and click **Pages**.
4. Under **Build and deployment** > **Branch**:
   - Select `main` from the dropdown.
   - Click **Save**.
5. Wait about 30-60 seconds. Refresh the page.
6. You will see a bar at the top saying: "Your site is live at..."

**🎉 Done! Your portfolio is now online.**

## Alternative: Using GitHub Desktop (Easier Deployment)

If you prefer a visual interface over the terminal:

1.  **Download & Install**: Get [GitHub Desktop](https://desktop.github.com/).
2.  **Add Repository**:
    *   Open GitHub Desktop.
    *   Go to **File** > **Add Local Repository**.
    *   Choose this folder: `/Users/adu/.gemini/antigravity/scratch/mech_portfolio`
    *   Click **Add Repository**.
3.  **Publish**:
    *   Click the **Publish repository** button in the top toolbar.
    *   **Name**: `adumahesh.github.io` (or `my-portfolio`).
    *   **Uncheck** "Keep this code private" (Required for free hosting).
    *   Click **Publish Repository**.
4.  **Enable Pages**:
    *   Go to your repository on GitHub.com.
    *   Go to **Settings** > **Pages**.
    *   Select Branch: `main` > Save.

