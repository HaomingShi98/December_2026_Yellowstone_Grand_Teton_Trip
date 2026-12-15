# December 2026 Yellowstone & Grand Teton Trip

A bilingual static trip site based on the provided itinerary. It runs without dependencies or an internet connection after download. External maps, menus and official updates require an internet connection.

- Open `index.html` to preview.
- Trip content and map pins are in `trip.js`.
- Images are reference crops from the supplied itinerary screenshots. Keep them as planning references and confirm your permission to redistribute them before making the repository public.
- The route diagram is schematic. Follow official road status and local signage. Named map links are used where the itinerary did not include a verified coordinate.

## GitHub Pages

Suggested repository slug: `December_2026_Yellowstone_Grand_Teton_Trip` under `HaomingShi98`.

1. Create or choose a repository in your account. Copy the **contents** of this folder to the repository root, so `index.html` and `assets/` are at the top level. Commit to `main`.
2. In **Settings → Pages**, choose **Deploy from a branch**, then **main** and **/ (root)**.
3. Once deployment succeeds, GitHub shows the live URL in Pages settings.

The website is prepared for public sharing and contains no booking confirmation codes, traveler names, ticket numbers, or private booking links. Keep the original itinerary private if it contains those details.

Mac destination requested:

`/Users/yx296/Documents/DesktopOrganizer/Personal/projects/December_2026_Yellowstone_Grand_Teton_Trip`

## Save external photo references locally

Run `python3 download_photos.py` from this project folder. To start with the Yellowstone examples, run `python3 download_photos.py --days 4 5`. Successful downloads are saved in `assets/` and referenced in `trip.js`; unavailable sources remain external. Review each photo's usage permissions and attribution before committing downloaded copies to a public repository.
