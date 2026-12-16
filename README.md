# Ritushwar Neupane — Portfolio

Static site (HTML + CSS + JS, no build step).

- **Highlights** (projects and events) are managed in a Google Sheet (see below).
- **Gallery photos** are managed in a Google Drive folder (see below).
- Everything else (profile, links, experience, skills) is in `js/data.js`.

## Run locally

```bash
python -m http.server 8000
# open http://127.0.0.1:8000/
```

## Hosting

The site is live at **https://ritushwarneupane.com.np**, hosted free on GitHub Pages.

- Every push to `main` redeploys it.
- The `CNAME` file tells GitHub Pages to use the custom domain. Don't delete it.
- The domain's DNS is on Cloudflare, with these records, all set to **DNS only** (grey cloud):
  - four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  - a `CNAME` record from `www` to `ritushwar.github.io`
- The site also runs on any other static host (Netlify, Vercel, Cloudflare Pages); `index.html` is the entry page.

## Search engines (SEO)

- Every page has a title, description, social-preview tags (`images/og-image.jpg`) and favicons.
- `index.html` and `about.html` carry structured data (schema.org `Person`) linking the site to
  LinkedIn, GitHub, Dhruva Tech and Tribhuvan University IOE Pashchimanchal Campus.
- `tools/build_seo.js` writes a plain-HTML copy of the content into each page, for search engines
  and link previews, and regenerates `sitemap.xml`. It runs automatically after each content sync;
  run `node tools/build_seo.js` by hand after editing `js/data.js`.
- `robots.txt` points crawlers to the sitemap.
- Google Search Console (https://search.google.com/search-console) is where the site is verified
  and the sitemap is submitted.

## Highlights: projects and events (Google Sheet)

Projects live in the Google Sheet **Portfolio_projects**:
<https://docs.google.com/spreadsheets/d/1N9djcSbpkhqqqlpt6HJEPWkl2RB6TJInNFyGGCZSpMw/edit>.
The sheet is shared as *Anyone with the link: Viewer*. Keep it that way.

- **One row = one project or event.** They show in the Highlights section in row order.
- **Type:** `Project` or `Event`. Visitors can filter by All, Projects or Events; the category filter applies to projects.
- **Events** also use **Date** and **Venue / Organiser**, and their pages show those instead of Year and Status.
- **Add a project or event:** fill in a new row. Title is required; everything else is optional.
- **Hide a row:** untick **Show**. Delete the row to remove it for good.
- **Photo:** paste a Google Drive share link to the photo (the photo must be shared as *Anyone with
  the link*), or a file already in the site such as `images/stepper_motor_close.mp4`. With no photo,
  the drawing picked in **Drawing** is shown.
- **Details:** start a section with `## Heading`, bullets with `- `, and write paragraphs as normal
  text. Use `[text](https://...)` for links and `**text**` for bold.
- **Specs:** one `Label: Value` per line.
- The sheet's **How to use** tab explains every column.

`tools/sync_projects.py` turns the sheet into `js/projects-data.js` and downloads Drive photos
into `images/projects/`. If the sheet can't be read, nothing changes.

## Gallery photos (Google Drive)

Gallery photos live in the Google Drive folder **Portfolio_gallery**
(<https://drive.google.com/drive/folders/1881GpqpMkeXA9o5RTxXUI3d_kPIRBZn_>). The folder is
shared as *Anyone with the link: Viewer*. Keep it that way.

**To add a photo:** upload it to the folder, then sync (see below).
- The **file name becomes the caption**: `robocon-finals-2026.jpg` becomes "Robocon finals 2026".
  Camera names like `IMG_2026...` get no caption.
- An optional **tile size** goes at the end of the name: `techfest-team__big.jpg`
  (`big`, `wide` or `tall`). Without one, the size is chosen from the photo's shape.
- New photos appear first. **To remove a photo**, delete it from the folder.
- For a custom caption, size or position, add `{ driveId: "...", caption: "...", size: "..." }`
  to `GALLERY` in `js/data.js`.

### Syncing (projects and gallery)

Both syncs run together and need no API key.

`tools/sync_drive_gallery.py` downloads the folder's photos (resized to at most 1600 px) into
`images/gallery/drive/` and updates `js/drive-gallery.js`. It needs no API key and no Python
packages. If Drive can't be reached, it changes nothing.

| Where the site runs | How the sync happens |
|---|---|
| Your computer | `python tools/sync_projects.py` and `python tools/sync_drive_gallery.py`, then refresh |
| **GitHub Pages** | Automatic every 6 hours via `.github/workflows/sync-content.yml`. To sync now: repo → **Actions** → *Sync content from Google Drive* → **Run workflow** |
| **Netlify** | Automatic on every deploy (`netlify.toml`). To sync on a schedule, add a Build Hook and call it from a cron service |
| **Vercel** | Set the *Build Command* to `python3 tools/sync_projects.py; python3 tools/sync_drive_gallery.py; true` |
| Any other host | Run both scripts before uploading |

Photos are served from your own site, not from Drive, so they load fast and keep working even if
Drive changes.

### Instant updates (optional, needs a Google API key)

With an API key, new Drive photos appear the moment the page loads, with no sync step. Photos
that are already synced still load from your own site.

1. Go to <https://console.cloud.google.com/>, create a project, then **APIs & Services → Library →
   enable "Google Drive API"**.
2. **APIs & Services → Credentials → Create credentials → API key**.
3. Restrict the key:
   - **Application restrictions → Websites**: your site's address: `https://ritushwarneupane.com.np/*` and `https://www.ritushwarneupane.com.np/*`
     and `http://127.0.0.1:8000/*` for local testing.
   - **API restrictions → Google Drive API**.
4. Paste it into `apiKey` in `DRIVE_GALLERY` in `js/data.js`.

A restricted key only reads public files from your own site's address, so it's safe in the page.
