# How to Deploy with Cloudflare Pages

This guide will help you connect your GitHub repository to Cloudflare Pages. This is the **best way** to host your website for free while keeping your code private.

---

## Step 1: Create a Cloudflare Account
1.  Go to [pages.cloudflare.com](https://pages.cloudflare.com/).
2.  Click **Sign Up** (if you don't have an account) or **Log In**.

## Step 2: Connect GitHub
1.  On the Cloudflare Dashboard, click **Workers & Pages** in the left sidebar.
2.  Click the blue **Create Application** button.
3.  Click the tab that says **Pages**.
4.  Click **Connect to Git**.
5.  Select **GitHub**.
6.  You will be asked to authorize Cloudflare. Click **Authorize Cloudflare**.
    *   *Note*: You can choose "All repositories" or select just your `adumahesh.github.io` repo.

## Step 3: Configure the Project
1.  Select your repository (`adumahesh.github.io`) from the list.
2.  Click **Begin setup**.
3.  **Project Name**: You can leave this as `adumahesh-github-io` or change it (e.g., `aditya-portfolio`).
4.  **Production Branch**: Leave as `main`.
5.  **Framework Preset**: Select **None** (since this is a plain HTML/CSS site).
6.  **Build Command**: Leave empty.
7.  **Build Output Directory**: Leave empty (or type `. ` if it asks, but usually empty is fine for root).
8.  Click **Save and Deploy**.

## Step 4: Wait for Deployment
Cloudflare will now clone your code and put it online.
1.  Wait about 1 minute.
2.  You should see a "Success!" message.
3.  It will give you a URL like `https://aditya-portfolio.pages.dev`.

---

## Step 5: Make Your Repo Private (Optional but Recommended)
Once the site is working on the Cloudflare URL:
1.  Go to your **GitHub Repository**.
2.  Click **Settings** > **General**.
3.  Scroll to the bottom "Danger Zone".
4.  Click **Change repository visibility**.
5.  Select **Make private**.
6.  Confirm the warnings.

**Your GitHub Pages site (`adumahesh.github.io`) will stop working**, but your **Cloudflare site will stay online!**
