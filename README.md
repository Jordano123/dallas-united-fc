# Dallas United FC: website

The full club website plus the club admin. Plain HTML, CSS and JavaScript:
no installs and no build step.

## Open it in Visual Studio Code

1. Unzip the folder and open it in VS Code (**File → Open Folder…**).
2. Install the **Live Server** extension (VS Code will suggest it).
3. Right-click `index.html` → **Open with Live Server**.
   The site opens at http://127.0.0.1:5500 and reloads every time you save a file.

You can also double-click `index.html` to open it in a browser. Everything works
that way too, except "install as an app", which needs Live Server or real hosting.

## The admin

Open **admin.html** (or click "Staff login" at the bottom of any page).

- Email: `alcino@dallasunitedfc.com`
- Code: `482913`

Change the codes in **Team & access**. Each person gets their own email + code and
only sees the sections they're allowed to use.

How saving works right now:

- Changes save by themselves as a **draft**. Press **Preview** to see the site with them,
  and **Publish** to put them live.
- **Live match mode** and visitor data (founders, tryout sign-ups, orders, questions…)
  go live straight away.
- Everything is stored **in your browser** (localStorage). That's perfect for building and
  testing, but each browser has its own copy. The next step (database) fixes that, so
  the whole team and every visitor share the same data.
- **Settings → Reset all content** puts the example content back.

## Folders

```
index.html … 404.html     one file per page
admin.html                the club admin
assets/css/site.css       the look of the whole site (colours at the top)
assets/css/admin.css      the admin's look
assets/js/data.js         the starting content (news, fixtures, squad, shop…)
assets/js/store.js        saving + loading  ← the only file that changes for the database
assets/js/i18n.js         English / Español words
assets/js/ui.js           menu, footer, cookie notice, shared pieces
assets/js/pages/*.js      one file per page
assets/js/admin/*.js      the admin (core + every section)
assets/js/qr.js           QR code maker
assets/js/registry.js     list of editable texts/pictures (made by tools/build_registry.py)
assets/brand/             the crest, DU letters, app icons, link-preview image
assets/img/               photos and product pictures
manifest.webmanifest, sw.js   "add to home screen" (install as an app)
```

## Colours

| Name | Hex | Used for |
|---|---|---|
| Dallas Navy | `#0A1628` | main dark colour, text |
| Lone Star Gold | `#F5B700` | buttons, highlights |
| Trinity Blue | `#1452D9` | links, labels |
| Deep blue | `#0F2A5E` | footer |
| Limestone | `#F1F0EC` | page background |

## Turn things on and off (Admin → Website switches)

Every page and home page section has an on/off switch: Shop, Tryouts, DU TV, Founders wall, The 214 Club, Our story, the countdown, the next-match bar, partner logos, the newsletter box, fan accounts and more.

- **Off** hides it everywhere: the menu, the footer, the home page, the fan account and its own page (anyone with an old link lands on the home page).
- **On** brings it back exactly as it was. Nothing is deleted.
- **DU TV paid passes** is off: DU TV is free for everyone. Turn it on and the audio and video passes come back with the same design.
- Press **Publish** after switching.

## Launch mode (the big switch)

Admin → Website switches → **Launch** puts the whole site in "we just started" mode with one switch:

- **Hidden:** standings, the next-match bar, the matchday block, the shop bag and the home page store section, and home slides that point to pages not open yet. The "Dallas United is here" slide loses its "See fixtures" button.
- **Coming soon page** (crest, short text, an email box for updates, Home and Tryouts buttons): DU TV, Shop, Match Centre, Ask the squad, Sign in and My account. The DU TV section on the home page stays.
- **Countdown page:** Matches shows the countdown to the first kickoff (Admin → Countdown sets the date).
- **Works as normal:** Home, News, Team, Tryouts, Founders, Our story, Partners, Volunteer, Support and Legal.
- Emails left in the coming-soon boxes go to Admin → Fans → Subscribers, tagged with the page they came from.
- All coming-soon texts can be changed like any other text.
- Turn Launch **off** when the season starts: everything comes back, nothing is lost. You can still look at a hidden page as an admin by adding `?asFan` to its address.

## Change any text, picture, icon or colour

- **Website text**: every word on every page. Pick a page or search for the words you see. Leave a box empty to go back to the original.
- **Website pictures & icons**: every big picture, the crest and the Instagram / TikTok / X / YouTube / Facebook icons. Upload your own PNG or paste a link.
- **Colors & Christmas**: change the club colours (or go back to the originals) and turn on **Christmas mode** with one click: a red and white banner on top, falling snow, green and red touches and a Christmas motto in the footer. Navy and gold stay.
- Partner names and logos are in **Partners**, everything else (news, players, matches, products, slides, tryouts, Our story) in its own section.

## Fan accounts (My Dallas United)

Fans sign up on **login.html** and land on **account.html**: next match, favourite player, founder card, 214 Club card, orders with tracking, donations, questions to the squad, profile and email/text settings. Sections follow the switches (shop off = no Orders tab, and so on).

In Admin → **Fan accounts** you see everyone who signed up (download as CSV), and **See the site as a fan** opens the account page as a test fan or as any fan by email. Nothing you click there is saved.

## For developers: the text registry

Texts and pictures in the page scripts are written as `DU.x('page.key', 'Default text')` and `DU.pic('page.key', 'assets/img/…')`. If you add new ones, run this from the folder above `site/` so they show up in the admin:

```
python3 tools/build_registry.py site
```

After changing page titles or descriptions in `tools/seo.py`, run `python3 tools/seo.py site` the same way.

## Showing up on Google (SEO)

Already done in the code:

- **Titles and descriptions** for every page, written with the words people search: "soccer club in Dallas", "soccer tryouts in Dallas, TX", "Dallas United FC". This is what Google shows in its results.
- **Club information for Google** (structured data): name, other names (Dallas United, DUFC), logo, city, the areas we serve (Dallas, Irving, Fort Worth, Arlington, Plano and more) and the five social accounts. This helps Google show the club box with the logo when someone types our name.
- **Tryout sessions and upcoming matches** are sent to Google as events, straight from the admin, so they can show up with their date and place.
- **sitemap.xml and robots.txt**: the list of pages for Google.
- A **plain-text version** of every page for search engines and link previews that don't run JavaScript.
- Link previews (WhatsApp, iMessage, Facebook, X) show the crest picture, the title and the description.
- The admin, sign-in and fan account pages are hidden from Google.

To change the titles, descriptions, areas or social links, edit the top of `tools/seo.py` and run `python3 tools/seo.py .` from the website folder. If the website address is not dallasunitedfc.com, change `SITE` there first.

**Before going live, replace the example content** (example matches, tryout dates, news, players). Google reads everything on the site as real.

Things only you can do (in this order, once the site is online):

1. **Google Business Profile** (business.google.com). The most important one for "near me" searches and Google Maps. Category: Soccer club. Use the home ground's address if the club has one; if not, hide the address and add the service areas (Dallas, Irving, Fort Worth, Arlington, Plano…). Add the logo, photos, website, phone and hours, and ask players and fans for reviews.
2. **Google Search Console** (search.google.com/search-console). Add the domain (it gives you a code to paste at the domain company), then send `https://dallasunitedfc.com/sitemap.xml`. Use "URL inspection → Request indexing" for the home page and tryouts page.
3. **Bing Webmaster Tools** (bing.com/webmasters). Import from Search Console in one click. Covers Bing, Yahoo and DuckDuckGo.
4. **Apple Business Connect** (businessconnect.apple.com) for Apple Maps and Siri. Safari itself uses Google.
5. **Get other sites to link to us**: the league, local news, sponsors, Dallas soccer groups, the parks where tryouts happen. Each link tells Google the club is real.
6. **Keep the site fresh**: a news post every week and real tryout dates.

Brand searches ("Dallas United FC") usually show up within days to a few weeks. Searches like "soccer tryouts near me" take longer, because bigger clubs compete for them; the Google Business Profile, reviews and links are what move it.

## League (UPSL) and the top of the site

- **Top bar (home page):** on computers it shows the UPSL logo, "UPSL · Division 1", the next match, kick-off time and the countdown. On phones it is one short line: UPSL logo · Next match · date · vs opponent.
- **Footer:** "Proud member club of the [UPSL logo] United Premier Soccer League" on every page.
- Turn both off with **Admin › Website switches › League logo**. Change the names in **Admin › Settings** (league short name, division, full name) and the logo file in **Admin › Website pictures** (use the official file the UPSL sends).
- **Language:** English and Español. The flag button shows the language you switch to (Mexican flag on the English site, US flag on the Spanish site).
- **Bag:** the shopping bag next to sign-in shows how many items are in the bag and opens it. It disappears when the shop is switched off.
- On phones the menu bar shows only the crest, flag, bag, sign-in and menu.

## The Matches page

- **Match day** tab: a navy top like every page head, with latest results and a short table on the left, the big match card in the middle, and the line-up, match stats and DU TV on the right. Under it, on the limestone background: upcoming fixtures, the full standings and match highlights.
- The big match card changes by itself: **before kickoff** (countdown, Add to calendar, fan vote "Who will win?"), **live** (LIVE and the minute, score, scorers, a 0–90 timeline of goals and cards) and **full time** (final score, highlights, Match Centre).
- **Fixtures**, **Results** and **Standings** tabs work like before (competition and month filters).
- **Sync to my calendar** downloads every match (or home matches only) in one calendar file, with an optional reminder 1 hour before. It works with Apple Calendar, Outlook and Google Calendar (Settings → Import). A link that updates by itself comes with the database.
- The fan vote counts one vote per device for now. Shared totals for everyone come with the database. Match stats only show when the match reporter enters them.
- The background picture of the match card is in Admin → Change texts and pictures (`matches.heroBg`).

## The line-up editor (Admin → Line-ups)

- **Formation:** tap 4-3-3, 4-4-2, 4-2-3-1 and the rest, or a formation you saved.
- **Click a player on the pitch:** set as captain, penalty taker, free kick taker, corner taker (left or right), Substitute, or Move to bench. The menu stays open so you can set several things at once.
- **Substitute:** players for the same position come first. If the captain comes off, you pick who gets the armband.
- **Drag with the mouse:** bench → a player on the pitch makes the substitution; a player on the pitch → the bench asks who comes on; pitch → pitch swaps two players.
- **Custom formation:** press Custom, then press and hold a player and move them (they snap to a grid). Name it and press Save formation: it shows next to the other formations from then on.
- **Set pieces**, **Unavailable** (the reason comes from Player availability) and **Rest of the squad** (Add to bench) are on the right.
- **Forward:** makes a one-page team sheet PDF (starting 11 with numbers, subs, captain and set-piece takers, unavailable players and the reason, staff, signature line) and opens an email to the people you choose. Save the referee, league, opponent and coaches emails once in Admin → Settings. Attach the PDF you downloaded; sending with the PDF attached automatically comes with the club email service.

## Match day: how live mode works

1. Before the game, set the team in Admin → **Line-ups** (see "The line-up editor" below).
2. At the stadium, open Admin → **Live match mode** on your phone and press **Kick-off**.
3. Tap what happens: goals, penalties, own goals, cards, subs. The home page Match Day section, the Matches page and the Match Centre switch to LIVE and update by themselves every few seconds.
4. The match keeps running if you close the page or go back to the website. Staff login (footer) takes you straight back. Only **Full time** ends it.

## Founder cards

Fans must follow the club (Instagram, TikTok or YouTube) to claim a number. Their number is reserved straight away; check them in Admin → Founders → **Approve**, then **Send card**. Turn the rule off with "Follow to claim".

## Things that are switched off for now

- **Tickets**: every ticket button is hidden. Turn them back on in Admin → Settings → "Ticket buttons". The ticket links on each fixture are kept.
- **Texting cards**: when a founder types their phone number, it is saved and shows in Admin → Founders. Real texts go out automatically once a text service (e.g. Twilio) is connected. Until then, use "Send card" → "Text it" in the admin: it opens Messages on your phone with the card link ready.
- **Wallet passes**: the Apple / Google Wallet buttons show a message until the passes are set up with Apple and Google.

## The promo video (home page)

The full-width video plays muted, on a loop, and can't be paused or clicked. The file is `assets/video/club-loop.mp4` (a placeholder made from the club pictures). To use your own: drop an .mp4 in `assets/video/`, then put its name in Admin → Homepage → "Video file". Keep it short (10 to 30 seconds) and under about 10 MB so it loads fast on phones.

## What's connected later (next steps)

| Feature | Today | Next step |
|---|---|---|
| Database (shared data, real sign-in) | saved in the browser | Supabase |
| Shop + donation payments | test checkout, no card charged | Stripe (or Shopify) |
| Newsletter, birthday & automatic emails | written and previewed in the admin | Mailchimp |
| Auto-posting to social media | settings saved | posting service |
| Visitor stats | club numbers only | privacy-friendly analytics |
| Apple / Google Wallet player cards | card designed, button shows a message | Wallet pass service |
| Tickets | links to Eventbrite / Ticketmaster | (already works) |
| Fan sign-in (Google / Apple) | email form only | Supabase Auth |

Before launch: have a lawyer review the text on `legal.html`, and replace the example
content (news, players, fixtures, partners) with the real club content.

## The 214 Club, Founders and the member cards

- **214-club.html** is the free supporters club. Fans follow us on social media (switch in Admin → Homepage → The 214 Club → "Follow to join"), fill in the form and get the blue card with their member number straight away. Fan of the Month is set in the same place.
- **founders.html**: the founder pass is now paid ($10 once, first 2,000, closes at the first kickoff, 5% to youth soccer). Price, closing date and the youth percentage are in Admin → Founders. There is no follow step any more. The page explains the Founders mark and the gold card.
- **The cards** (gold and blue) are pictures in `assets/img/card-*.jpg` with the number, name, area and month written on top live. Move the mouse to turn a card, click or tap to flip it. To change the art, re-run `cards/cards.py` from the card kit.
- Wallet buttons show a message until real Apple / Google Wallet passes are set up (needs an Apple Developer account and a Google Wallet issuer account).

## Shop: Founders shop, pre-orders, names and numbers

- **founders-shop.html** shows products marked "Founders only". Founders unlock it with their founder number and the email they paid with. Tees marked "Founder number" carry their number on the back of the neck.
- Products with a back picture show the back when the mouse is over them.
- **Pre-order**: tick "Pre-order" on a product and set the closing date in Admin → Shop & orders. Until then every size is open with a countdown; after it closes, enter stock per size and the shop shows "3 left" or "Sold out".
- **Name and number** (+$15, up to 12 letters) with a live preview. Custom items can't be returned. Every name waits in **Admin → Shop & orders → Names waiting for a check** (Approve / Fix spelling / Refuse). Rude words are flagged automatically.
- **Pre-order totals** by size and **Download factory order** give the jersey company a spreadsheet of every shirt (size, name, number) plus extra blanks.
- **Pickups**: "Text: it's ready" opens Messages with the text written, and marks the order Ready.
- **Shop address**: put `https://shop.dallasunitedfc.com` in Admin → Shop & orders → Shop address once that address exists. Shop links open in a new tab (switch in the same place). Until the shared database is live, a bag started on one address doesn't carry over to the other.

## Our story: the crest, one symbol per scroll

The crest stays pinned while each scroll lights up one part (`assets/brand/crest-steps/*.svg`). Titles, texts, photos and which part lights up are in Admin → Our story. Scrolling back up from below starts at the last symbol.

## Version 10 (November 2026)
- Founders: 500 spots at $25, no deadline. Date of birth required (birthday messages), phone optional.
- 214 Club: no perks list, date of birth on the form, phone-wallet picture (Admin → Website pictures → club.walletImg). Member cards turn with the mouse but no longer flip.
- Launch mode now also hides the shop and Partner with us. New switches: Stats in the Match Centre, “Watch live” button.
- Matches: one clean match card (no side panels, no fan poll). “Watch live” plays the YouTube link set on the fixture (Admin → Fixtures → Live stream link).
- Tryouts: step-by-step registration (welcome → player info → waivers with typed signature → review → confirmation). Fee, venue, age text and the waiver texts are in Admin → Tryouts. Have a Texas attorney review the waivers.
- Volunteer form: waiver + typed signature. Our Story: bigger pictures and an editable “Our story” section.
- No “Dallas Stadium” anywhere: home venue shows as “Home field (TBA)” until you set one.

## November 17 update
- One menu bar on every page except the store (Juventus style): menu button in its own block, big links, crest in the middle, league logo + Store in a white block, language + login in a black block. See-through at the top, solid once you scroll. Admin switch: “New top menu”.
- Store button: shows “Coming soon” while the shop is off (Admin switch “Store button in the top corner”).
- League: now the Metroplex Premier League (MPL). Logo in assets/brand/mpl.png, changeable in Admin → Website pictures. League website link in Settings.
- Home: picture or video at the top (Homepage → “Top of the home page shows”), smaller arrow, red hover on socials and login, “League” in the menu, left menu stops at the top section, new launch news stories.
- Dallas United section: motto “We are Dallas / Together we rise”, stamp and number strip removed, drawn 214 added, armadillo picture upload.
- News page: new “Latest news” layout with tabs and tall cards. DU TV: full-screen latest video with a play button.
- Player page: taller top, “All players” next to “Get player card”. 214 Club top is taller. Founders page: shop part hidden while the shop is off.
- Admin: removed settings for parts that are no longer on the site (Where we play, kit band, UPSL auto standings, Match Centre stats); old top-of-home settings sit in a closed “Old designs” box. Team & access: switch on exactly which admin pages each person can open.
- Old versions of changed files are in _old-code.

## Live Instagram feed (November 17)

- The home page Instagram grid can now show the club's real posts, refreshed every hour. Videos and reels play silently on hover (on phones, when they scroll into view), and hovering shows the caption, likes, comments and date.
- The club's own Instagram server is in `server/instagram/` (a free Cloudflare Worker). Follow `server/instagram/SETUP.md` once, then paste the Worker link into Admin → Homepage → Instagram → Live Instagram feed link.
- Until then, or if the feed is ever down, the grid shows the posts added by hand in Admin.

## November 17 update (evening): home page

- Left menu: the name shows again when you hover an icon. The three dots menu text is a bit smaller.
- Match cards: "Last result" and "Following match" tags next to "Next match".
- News: tall picture boxes with the title and a Read article (or Watch video) button on the picture, no title above, arrows and All news below. Old layout: Admin → Homepage → "News as boxes" off.
- Instagram: 8 posts at a time (4 × 2 on computers, 2 × 4 on phones) with arrows.
- 214 Club: its own full-width, taller section. Old box: Admin → Homepage → "214 Club as its own big section" off.
- Become a Founder is hidden everywhere (Admin → Features → Founders turns it back on).
- New "Stay in the loop" and a new blue footer with the motto running along the bottom. Old footer: Admin → Features → "New footer" off.

## November 18 update

- Home: news boxes are shorter, some are wider, and the row loops both ways. Newest news and videos always show first (new items get today's date).
- Home Instagram: up to 20 posts, 8 at a time, taller tiles, loops; the left arrow only shows once you've moved.
- Home 214 Club: one member card you can tilt with the mouse; Admin → Homepage has the name, city and number on the card, and the picture behind is shown blurred.
- Footer: the previous footer is back; the new “Stay in the loop” stays.
- News page: full-screen hero picture (Admin → Text & pictures → news.hero) and a grid of picture boxes, some wide.
- DU TV page: “Featured” uses the same spaced boxes as the home page.
- 214 Club page: hero, How to join, Instagram (same as home), What's on it, Claim your card, Fan map. The extra photo sections can be turned back on in Admin.

## November 18 update (2)

- Matches page: full-screen next match, last result strip, second menu (Fixtures · Results · Table · Highlights · competition · sync) that sticks under the top menu, season at a glance, first 6 fixtures with “All fixtures”, results cards with Match Centre and highlights, table with “Our season”, highlights in DU TV style, “Never miss a match”.
- Team, Tryouts, Partners, Volunteer and Support: the first section fills the screen.
- Fonts: two only. Anton for all titles, Inter for all text (Gloock removed).
- Admin → News: “Box size” on each story (Auto, Normal, Wide).
- Admin menu hides pages for things switched off (Shop, Founders, etc.). Turn them on in Website switches & launch.

## November 18 update (3)

- Matches page rebuilt: full-screen next match with countdown and latest results; Fixtures, Results and Table are separate tabs; month bar plus Season and Competition filters; Juventus-style rows (played: watch + Match Centre; upcoming: add to calendar + match info); Premier-League-style table (rows can have move: up/down in the data). “Never miss a match” and the highlights section are removed from this page.
- Games whose date has passed but have no score yet show “Score to come” (home strip and Results).
- Team page: full-screen top with a big title and the filter pills in one bar.
- Admin uploads are made smaller when the browser can't use its picture store (e.g. when the site is opened through a 192.168… address).

## November 22 update

- New shield crest on every page (top bar, menu, footer, match rows, cards, Instagram avatar). The files are `assets/brand/crest.svg`, `crest-white.svg` and `crest-jersey.svg`; the old crest is in `_old-code/old-crest`.
- New browser and phone icons made from the shield.
- New club colors across the site: club blue `#1F4FAF`, Trinity blue `#7CC4F2`, white, and midnight navy `#121A2B` for dark backgrounds. Bronze/gold and the red buttons are gone; red is kept only for live match tags and red cards.
- "Our colors" on the Our story page, the shop line and the player card now use the new colors. Saved data from before updates itself on first load (data version 29).
- Admin → Look and Admin card presets use the new colors.

## November 25 update

- New heron crest everywhere (top bar, menu, footer, match rows, 214 Club card, Instagram avatar, Our story). The files are `assets/brand/crest.svg` (full colour on a white disc, works on any background), `crest-white.svg` (white and Trinity Blue, for dark pictures), `crest-jersey.svg` and `icon.svg` (white heron on a Bluebonnet disc, for small sizes), and `lockup.svg` (crest with the DALLAS UNITED FOOTBALL CLUB name). The old shield files are in `_old-code/old-crest-nov22`.
- New browser tab and phone icons (`favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`) and a new link-preview picture (`share.jpg`).
- Home page: the armadillo next to "We are Dallas" is replaced by the crest. Admin → Homepage has "Show the old armadillo drawing instead of the crest" if you ever want the old drawing back.
- The big DALLAS UNITED letters, the founding year and the area-code drawing use Bluebonnet Blue `#1F4FAF`. The red and pink lines are now Trinity Blue `#7CC4F2`.
- Menu links, the sign-in link and the social icons turn Trinity Blue on hover instead of red, on every page.
- Background pictures behind DU TV, Games, the 214 Club and Founders now show clearly. Admin → Homepage → "Section background pictures" lets you choose Clear, Soft or Faint (the old blue wash).
- The 214 Club card picture was rebuilt with the new crest, Trinity Blue text and a Bluebonnet gradient. The Founders card keeps its gold mark.
- Our story page: new "Behind the crest" text and six "Piece by piece" steps (heron, Trinity ring, name, EST. 2026, circle, colours) with their own pictures. The crest shows in full. "Bluebonnet Blue" is now the name of the main club colour. Saved data updates itself on first load (data version 30).
- Old versions of every changed file are in `_old-code` (names end in `.before-nov25.old.txt`).

## Round 3: Slate & Yellow club colours
- New club colours: Heron Slate #44596B, Bill Yellow #F2C230, Night Slate #1C252F, white as the light colour. Bluebonnet and the light-blue ring are gone.
- Crest: wider gap between the inner circle and the middle ring (your edit), slate heron, yellow middle ring. White crest keeps the yellow ring.
- Updated: all CSS colours, favicon and app icons, share image, 214 Club card, Story page colour texts (EN/ES/FR). Founders pages left as they were.
- Old files are in _old-code as *.before-round3-slate.old.txt.

## Round 3b: home page refinements
- Instagram section is white; standings section is yellow; the crest in the "Dallas United" section is now the white crest so it stands out.
- Footer hover text is now "THE HERONS" (set in Admin text key v2.fwes). Newsletter uses the footer colour with a yellow button.
- Footer links, Back to top and the policy links turn yellow on hover; footer social icons use the same yellow outline hover as the home hero.
- DU TV and Games tiles no longer get a yellow outline on hover (play button still turns yellow). "All news" and other "more" links turn yellow on hover.


Round 8: head to head, matchday weather, club calendar, partner tiers, season goal + donate link, match report draft in Admin, menu search, wallpapers, per-page share pictures.
Round 9: captain badge, competition chips, top scorers, home/away record, record cards, half-time score, live penalty shootout (Admin + Match Centre), match photos, reading time + share buttons (WhatsApp, Instagram story, X, copy link), quick scheduling for posts, DU TV continue watching + playlists + lengths, tryout spots left + tryout day timeline, 214 member count, Our story timeline + founders, volunteer role cards, Honours (home, Our story and honours.html), first-visit crest intro.
Round 10: Slates & Blues crest, clean menu drawer, scroll mouse, Games spacing, season-goal band off, new Dallas United section (WE ARE DALLAS circle, nickname), honours Inter-style + off by default, full-screen heroes, Matches table spacing + Season so far trimmed, match report with half-time and penalties, head to head fixed + opponent pick-list, live events saved at full time for player stats, 214 Club re-ordered + Instagram first + DFW cities, X removed, About the MPL page removed, pill buttons, round social icons.
Round 10b: official crest files from Illustrator (all versions), exact Trinity Blue #2F7FC1, new press kit page with every logo in SVG/PNG/PDF/EPS, colours, fonts, crest rules, club facts and a download-everything zip.
Round 11: menu opens with the top bar still visible (slate X), store hover = yellow icon, colour system (blue buttons + yellow ring hover, slate menu with yellow arrows and sliding lines), new site title, new wallpapers page (9 designs, 9 devices up to 5K).
Round 11b: new favicon + home-screen icon from the full-colour crest (favicon.svg, favicon.ico, 16/32px, 180/192/512px), manifest colours, full-colour crest on member/wallet cards and the Instagram avatar.
Round 12: full-colour crest (on a white disc) everywhere on dark backgrounds, title 'Dallas United FC | Official Website', hover system v2 (sweeps, lifts, growing lines), Running Man in the top bar (Coming 2028), Our story: What we stand for.
Round 13: hero mouse (no circle/line, bigger), no sound button, staff preview of hidden pages (fan login/account, shop, founders), Admin clean-up (switched-off and staff-tool groups, club calendar fix), full-colour crest for small crests.
Round 14: favicon fixed on every page (new ?v=3 addresses, one set in the SEO tool), 214 Club page title fixed, home title 'Dallas United FC | Official Website | We Are Dallas', fan sign-in redesign, fan account: countdown, I'm going, live score, flip cards, player stats, perks strip.
- Round 15: Home phone version — short hero with big centre links and see-through bar, Bayern-style next match (countdown, card, arrows + dots, All matches), swipe-only news/DU TV/games/spotlight, Leeds-style Instagram (stats header, 2 posts per page, tap to see caption), table buttons under ranking, trimmed Dallas United section, newsletter button under the email, footer dividers and tidy links, no search in phone menu. Tested 280px to 1024px.
- Round 16: phone fixes across pages — left-aligned links, centred Instagram header, We Are Dallas auto swap on phones, same newsletter + footer on every page, article More news like Home, shorter page heroes, competition chips toggle (no All), tidy match rows, timeline scrolls sideways, recent matches in columns, no carousel arrows on phones, 214 card first, volunteer consent lines, tryout sessions section off by default.
- Round 17: News page boxes like Juventus (phone: 2 tall + 1 big; computer: big box every 5), photo galleries (count badge, photo grid in the story, tap to view), 214 Club removals on computer too.
- Round 18: original crest (no white disc) everywhere but the footer, new favicon, bigger crest intro on arrival/reload, phone: menu icon in hero, Bayern next match, Leeds Instagram (Home + 214), news Wide/Normal same on Home and News page, gallery count on Home, no hover effects on phones, bigger small text, story page title lower, no duplicate More news / All news, DU TV link only once, lineup goals from saved events, same hero size on all pages, 214 hint text and tryout spots counter off, Liverpool-style team cards, player page (one-line name, big photo, card button, sticky Pick player), Our Story as one page of chapters.
- Round 19: player page on computer (no card button, bigger name, Pick player stays on screen), top menu hides at the newsletter/footer on phone and computer.
- Round 20: hero mouse hides on scroll, footer uses the same crest as the menu, cleaner team cards on phone, more space on the player page, Pick player stays until the footer.
- Round 21: every page loads the newest CSS/JS (version tags) so browsers stop showing old copies.
- Round 22: intro once per visit, GF in table, white crest in menu/footer/favicon, Instagram 2 per page on phone, news Portrait/Landscape boxes keep their shape, news page hover like Home.
- Round 23: sample/placeholder pictures and videos are no longer shown (boxes stay in club colours until real photos are added).
- Round 24: Trinity blue try-out look (theme-blue.css built by tools/blue.py + theme-blue-extra.css); ranking next to the Player spotlight (Admin switch). Official site: add ?theme=blue to any link to preview, ?theme=official to go back.
