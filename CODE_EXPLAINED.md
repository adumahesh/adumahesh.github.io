# Under the Hood: Your Portfolio Code Explained

This guide provides a technical "deep dive" into the files that make up your website. Use this to understand the logic behind the layout and features.

---

## 1. HTML: The Structure (`index.html`)

The HTML file is the backbone. Here are key sections explained:

### The Head Section
```html
<head>
    <meta charset="UTF-8"> <!-- Ensures text characters display correctly -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0"> <!-- Critical for mobile responsiveness -->
    <title>Aditya Mahesh | Piping Engineer</title> <!-- The tab title -->
    
    <!-- External Resources -->
    <link href="https://fonts.googleapis.com..." rel="stylesheet"> <!-- Loading custom fonts from Google -->
    <link rel="stylesheet" href="style.css"> <!-- Linking your custom styles -->
</head>
```

### The Header & Navigation
```html
<header class="header">
    <div class="container nav-container">
        <!-- The 'container' class adds padding on the sides so content isn't stuck to the edge -->
        <a href="#" class="logo">AM<span class="dot">.</span></a>
        <!-- The navigation list. 'nav-link' is used in CSS to style the text. -->
    </div>
</header>
```

### Semantic Sections
We use "Semantic HTML" which describes *what* the content is:
-   `<header>`: Top navigation area.
-   `<main>`: The primary content of the page.
-   `<section>`: Logical groups of content (Hero, About, Experience).
-   `<footer>`: Bottom copyright area.

---

## 2. CSS: The Style (`style.css`)

CSS controls the look.

### CSS Variables (`:root`)
We define colors once at the top so we can use them everywhere. If you change a color here, it updates across the whole site.
```css
:root {
    --primary-color: #00ff88; /* The neon green color */
    --bg-color: #0a0a0a;      /* The dark background */
    --text-color: #ffffff;    /* White text */
}
```

### Flexbox Layouts
We frequently use `display: flex` to align items.
```css
.nav-list {
    display: flex;       /* Lays out list items in a row instead of a column */
    gap: 2rem;          /* Adds space between items */
    align-items: center; /* Vertically centers them */
}
```

### Media Queries (Mobile Responsiveness)
This is how we make the site look good on phones.
```css
@media (max-width: 768px) {
    /* Rules in here ONLY apply when screen is smaller than 768px (tablets/phones) */
    .nav-list {
        display: none; /* Hide the menu links by default on mobile */
    }
}
```

---

## 3. JavaScript: The Logic (`script.js`)

JavaScript handles the mobile menu toggle.

### Selecting Elements
First, we tell JS which HTML elements we want to control.
```javascript
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navList = document.querySelector('.nav-list');
```

### Event Listeners
We listen for a "click" on the button.
```javascript
mobileMenuBtn.addEventListener('click', () => {
    // When clicked, we toggle the 'active' class on the list
    navList.classList.toggle('active');
    
    // In CSS, we have a rule: .nav-list.active { display: flex; }
    // So adding this class makes the menu appear!
});
```

---

## 4. Deployment Script (`deploy.sh`)

This shell script automates `git` commands.

```bash
#!/bin/bash
set -e # Stops the script immediately if any error occurs

echo "🚀 Starting Deployment..."

# 1. Add all changes
git add . 

# 2. Commit changes
# Uses a generic message. You can customize this if you want specific history.
git commit -m "Update portfolio content and theme" || echo "Nothing to commit"

# 3. Setup Remote (Safety step)
# Ensures 'origin' is always pointing to the right GitHub URL
git remote remove origin 2>/dev/null || true
git remote add origin https://github.com/adumahesh/adumahesh.github.io

# 4. Push to GitHub
# Pushes the 'main' branch to the 'origin' remote
git push -u origin main
```
