# Zero to Hero: Your Portfolio Website Guide

Welcome to the comprehensive guide for managing your personal portfolio website! This manual is designed for absolute beginners to understand how the website works, how to edit it, and how to publish changes to the world.

---

## 1. How Your Website Works

Think of your website like a house. It is built using three main technologies:

![Web Architecture](images/web_architecture_guide_1766047335999.png)

1.  **HTML (The Skeleton)**: This is the structure. It defines *what* is on the page (headings, paragraphs, images).
2.  **CSS (The Style)**: This is the paint and decoration. It defines *how* things look (colors, fonts, spacing, dark mode).
3.  **JavaScript (The Interactivity)**: This is the wiring. It makes things *do* stuff (like the mobile menu opening/closing).

---

## 2. Your Project Structure

When you open your project folder in VS Code, you see several files. Here is what they do:

![Folder Structure](images/folder_structure_visual_1766047375801.png)

-   **`index.html`**: The main page of your website. **You will edit this file the most.**
-   **`style.css`**: The design rules. Edit this if you want to change colors or layouts.
-   **`script.js`**: The logic for interactive elements.
-   **`deploy.sh`**: A "magic script" we created to handle publishing your site to the internet automatically.

---

## 3. How to Edit Content

Let's say you want to update your **Job Title** or fix a typo.

1.  **Open VS Code**.
2.  **Click on `index.html`** in the left sidebar.
3.  **Find the text** you want to change.
    *   *Tip*: Press `Command + F` (Mac) or `Ctrl + F` (Windows) and type the word you are looking for (e.g., "Piping Engineer").
4.  **Edit the text**. Be careful not to delete the surrounding tags like `<p>` or `<h1>`.
    *   *Example*: Change `<h1>Piping Engineer</h1>` to `<h1>Senior Engineer</h1>`.
5.  **Save the file**. Press `Command + S`.

---

## 4. How to Deploy (Publish) Changes

Making changes on your computer doesn't automatically show them on the internet. You need to **Deploy**.

We have set up a simple workflow for this:

![Deployment Flow](images/git_deployment_flow_1766047354202.png)

### Step 1: Open the Terminal
In VS Code, if you don't see a "Terminal" panel at the bottom:
-   Go to the top menu: **Terminal** > **New Terminal**.

### Step 2: Run the Deployment Script
Type this exact command into the terminal and press **Enter**:

```bash
./deploy.sh
```

### Step 3: Watch it Go!
The script will automate the complex Git commands:
1.  It checks for your changes.
2.  It "commits" (saves) them to history.
3.  It "pushes" (uploads) them to GitHub.

When it says **"✅ Deployment Complete!"**, you are done!

**Note**: Changes can take 1-2 minutes to appear on `https://adumahesh.github.io`.

---

## 5. Troubleshooting Common Issues

**Q: The script says "Permission denied".**
**A**: Run `chmod +x deploy.sh` in the terminal once to make it executable.

**Q: I don't see my changes online yet.**
**A**: GitHub Pages needs a moment to refresh. Wait 2 minutes and refresh your browser (try `Command + Shift + R` for a hard refresh).

**Q: I broke the layout!**
**A**: Don't panic. You can undo changes in VS Code with `Command + Z`.

---

## How to Save this Manual as PDF
To print this guide or save it as a PDF:
1.  Open this `MANUAL.md` file in VS Code.
2.  Open the Command Palette (`Command + Shift + P`).
3.  Type **"Markdown: Open Preview"**.
4.  Right-click the preview window and select **Print** -> **Save as PDF**.
