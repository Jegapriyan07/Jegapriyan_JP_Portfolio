# Jegapriyan D | AI Engineering & JP Automation Studio

Complete editable static website exported from the published portfolio (version 10, 28 December 2026).

## Pages
- `/` — engineering portfolio, followed by the Studio reference and projects.
- `/consulting/` — JP Automation Studio, capabilities, case studies and enquiry flow.

The latest résumé, green-and-cream Studio logo, photographs, illustrations, styles, animation scripts, fonts and project carousel are included. There are no build dependencies, server secrets or database requirements. The enquiry form prepares an email or WhatsApp draft; its visitor must send it through their chosen app.

## Deploy from a GitHub repository to Vercel
1. Extract the ZIP. The repository root must contain `public/` and `vercel.json`.
2. Open the extracted directory in a terminal and push to your own GitHub repository.

   ```sh
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
   git push -u origin main
   ```

3. In Vercel, use Add New → Project → Import the repository. Choose the **Other** framework preset. Root directory: repository root. Build command: empty. Output directory: `public`. The included `vercel.json` configures these settings.
4. Deploy. Open the permanent production URL, and test both the root page and `/consulting/`, résumé download, and enquiry form.
5. For future updates, edit files in `public/`, commit and push to the same production branch. Vercel will update the production deployment while retaining its assigned production domain.

Important: Vercel's Hobby plan is limited to personal/non-commercial usage. For a site actively promoting paid Studio services, choose a commercial-use plan or another suitable host. See https://vercel.com/legal/terms.

## Local preview
Run `python -m http.server 8000 --directory public` from the repository root and visit http://localhost:8000/.

## Editing
- Engineering HTML: `public/index.html`
- Engineering styles and interaction: `public/styles.css`, `public/script.js`
- Studio HTML, styles and interaction: `public/consulting/index.html`, `studio.css`, `studio.js` in that folder
- Shared images, PDF, and vendored frontend assets: `public/assets/`

Do not include API credentials or internal client material in public assets.
