# Vinuki's Portfolio ✿

A personal portfolio website. All the text lives in **one file**, so you can update everything without touching any code.

---

## 1. Get your own copy (2 minutes)

1. Sign in to GitHub and open **https://github.com/DinithiG/portfolio-vinuki**.
2. Click **Fork** (top right), then **Create fork**.
   You now have your own copy at `github.com/vinukkii/portfolio-vinuki`.

## 2. Put it online with Vercel (3 minutes)

1. Go to **https://vercel.com/signup** and choose **Continue with GitHub** (use your `vinukkii` account).
2. Click **Add New… → Project**.
3. Find **portfolio-vinuki** in the list and click **Import**.
   (If it isn't listed, click **Adjust GitHub App Permissions** and give Vercel access to it.)
4. Leave every setting as it is (Vercel detects **Astro** automatically) and click **Deploy**.
5. After about a minute you'll get a live link like `portfolio-vinuki.vercel.app`. 🎉

**Nicer address:** in Vercel open your project → **Settings → Domains** and change it to something like `vinuki.vercel.app` (if it's free), or connect a domain you own.

Then put that address in `astro.config.mjs` (the `SITE_URL` line) so link previews work.

## 3. Make it yours

Everything is edited on the GitHub website, so you don't need to install anything.

### Change the text
1. In your repo, open **`src/config/index.ts`**.
2. Click the ✏️ **pencil** icon (top right of the file).
3. Change the words inside the quotes `"..."`: your name, intro, jobs, projects, education, skills and contact details.
4. Click **Commit changes…** → **Commit changes**.
5. Vercel updates the live site in about a minute.

Rules to avoid breaking it:
- Keep the quotes `"..."` and the commas `,` at the end of lines.
- To remove something (e.g. an extra project), delete the whole `{ ... },` block.
- To add something, copy an existing `{ ... },` block and paste it below.
- If the site stops updating, open the latest deployment in Vercel and check the error. It's usually a missing quote or comma.

### Add your photo
1. In your repo, open the **`public`** folder → **Add file → Upload files**.
2. Upload your photo (e.g. `vinuki.jpg`) and commit.
3. In `src/config/index.ts`, change `image: "/profile.svg"` to `image: "/vinuki.jpg"`
   (and `socialImage` too, for link previews). A portrait photo looks best.

### Add your CV
Upload a PDF to `public` (e.g. `Vinuki_CV.pdf`) and set `resume: "/Vinuki_CV.pdf"` in the config. A **CV** button appears in the menu.

### Project pictures
Upload images to `public`, then add `image: "/my-project.png",` to a project. Without an image, a colourful shape is shown instead.

### Change the colours
Open `src/styles/global.css` and change the hex codes at the top (`--color-accent`, `--color-sage`, etc.).
[coolors.co](https://coolors.co) is handy for picking colours.

---

## For developers (optional)

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # type-check + build to dist/
```

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com). Content is in `src/config/index.ts`, sections in `src/components/`.
