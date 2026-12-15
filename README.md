# December 2026 Yellowstone & Grand Teton Trip

**Live site:** https://haomingshi98.github.io/December_2026_Yellowstone_Grand_Teton_Trip/

A bilingual static trip site based on the provided itinerary. It runs without dependencies or an internet connection after download. External maps, menus and official updates require an internet connection.

- Open `index.html` to preview.
- Trip content, day photos and map pins are in `trip.js`.
- Images are reference crops from the supplied itinerary screenshots plus linked or downloaded photos from third-party sites. Keep them as planning references and confirm your permission to redistribute them before making the repository public.
- The route diagram is schematic. Follow official road status and local signage. Named map links are used where the itinerary did not include a verified coordinate.

## GitHub Pages

Suggested repository slug: `December_2026_Yellowstone_Grand_Teton_Trip` under `HaomingShi98`.

1. Create or choose a repository in your account. Copy the **contents** of this folder to the repository root, so `index.html`, `trip.js` and `assets/` are at the top level. Commit to `main`.
2. In **Settings → Pages**, choose **Deploy from a branch**, then **main** and **/ (root)**.
3. Once deployment succeeds, the site is live at https://haomingshi98.github.io/December_2026_Yellowstone_Grand_Teton_Trip/ (also shown in Pages settings).

### Updating the live site

After the one-time setup above, every push to `main` redeploys the site automatically.

- Watch progress in the **Actions** tab (`pages-build-deployment`). A green check means the new version is live, usually within a minute or two.
- If the site still looks old, hard-refresh (Cmd+Shift+R) or open it in a private window. Browsers may cache files for about 10 minutes.
- When uploading through github.com, check that files land at the repository root (or in `assets/`), not inside a nested project folder.
- File names are case-sensitive on GitHub Pages, even though macOS usually isn't.
- To force a redeploy without changes, run `git commit --allow-empty -m "Redeploy Pages" && git push`, or re-run the latest `pages-build-deployment` workflow in **Actions**.

The website is prepared for public sharing and contains no booking confirmation codes, traveler names, ticket numbers, or private booking links. Keep the original itinerary private if it contains those details.

Mac destination requested:

`/Users/yx296/Documents/DesktopOrganizer/Personal/projects/December_2026_Yellowstone_Grand_Teton_Trip`

## Save external photo references locally

`download_photos.py` downloads the remote day photos listed in `trip.js`, saves them in `assets/` as `reference-*.jpg/png/webp/avif/gif`, and adds a `local` path to each card. Photos that fail to download stay linked to their original source, and the script prints the reason for each failure.

Run it from this project folder:

```bash
python3 download_photos.py
```

To download only certain days, for example the Yellowstone days, run `python3 download_photos.py --days 4 5`. Re-running the script only retries photos that don't have a local copy yet.

### If downloads fail with `CERTIFICATE_VERIFY_FAILED`

Python can't verify HTTPS certificates. This is common with Python from python.org and on networks that inspect HTTPS traffic. Install `truststore` once so Python uses the Mac's trusted certificates:

```bash
python3 -m pip install truststore
```

Then run the script through it:

```bash
python3 -c "import truststore; truststore.inject_into_ssl(); import runpy; runpy.run_path('download_photos.py', run_name='__main__')"
```

Other errors are usually on the source website's side:

- `404 Not Found`: the image no longer exists at that link. Replace the card's `url` in `trip.js`.
- `403 Forbidden` or `Connection reset by peer`: the site blocks scripts. Save the image from your browser into `assets/` and add `"local": "assets/your-file.jpg"` to that card.
- `502 Bad Gateway` or `timed out`: a temporary server problem. Try again later.

### Replacement photos

`replace_photos.py` swaps five broken photo links (Moose Ponds, Firehole BBQ, Slough Creek, Tacos El Gordo and Molly Tea) for working sources, then you can download them as above:

```bash
python3 replace_photos.py
```

It only changes those five cards and is safe to run more than once.

### Publishing downloaded photos

After downloading, commit the new files in `assets/` together with the updated `trip.js`:

```bash
git add assets trip.js
git commit -m "Save photo references locally"
git push
```

Most downloaded photos are copyrighted by their original sites; the Slough Creek NPS photo is public domain. Review each photo's usage permissions and attribution before committing downloaded copies to a public repository. Each photo card keeps a source link for credit.
