# 12-1 Homework: Probability

A study page for the 12-1 homework. Each problem set has a video walk-through and a "Check your answer" button.

## Files
- `index.html` – the page
- `videos/` – the five walk-through videos (MP4, so they play on iPhones, Chromebooks, and everything else)
- `images/` – thumbnail images shown before a video is played

## Putting it on GitHub Pages
1. Sign in at github.com and click **New repository**. Name it (for example `probability-12-1`), set it to **Public**, and click **Create repository**.
2. On the new repo page, click **uploading an existing file**. Drag in `index.html`, `README.md`, and the `videos` and `images` folders. Click **Commit changes**.
3. Go to **Settings → Pages**. Under "Branch," choose `main` and `/ (root)`, then click **Save**.
4. Wait a minute or two and refresh. Your link will appear at the top of the Pages settings, like `https://YOUR-USERNAME.github.io/probability-12-1/`.

## Adding another lesson later
Copy one of the `<section class="part">` blocks in `index.html`, change the text and video file name, and add a matching link in the `<nav>` list.

## Guided examples
Each section starts with a step-by-step example similar to the homework. Students answer one small question at a time (typed answers can be fractions, decimals, or percents), get a hint if they miss, and can press "Show me" to skip ahead.

The examples live in `guided.js`, at the top of the file, in plain text. To change one, edit the wording or numbers there. To add one, copy an example, give it a new name (like `ex9`), and add that name to a `<div class="guided-slot" data-examples="...">` line in `index.html`.
