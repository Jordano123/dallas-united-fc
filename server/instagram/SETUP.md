# Live Instagram feed: setup

This folder is the club's own Instagram server. It runs for free on Cloudflare Workers. It keeps the Instagram key secret, gets the latest posts every hour, renews the key by itself and gives the website a clean list of posts.

You only do this once. It takes about 30 minutes.

What you need:
- The login for the club's Instagram account.
- A Facebook account (only to sign in to Meta's developer site).
- A free Cloudflare account.

Meta and Cloudflare sometimes rename their menus. If a button below has a slightly different name, look for the closest match.

---

## Part 1: Instagram

### 1. Make the club account Professional
In the Instagram app, go to **Settings → Account type and tools → Switch to professional account**. Pick **Business** or **Creator**. It's free, and you can switch back.

### 2. Create a Meta app
1. Go to **developers.facebook.com** and sign in. Accept the developer terms if this is your first time.
2. Click **My Apps → Create app**.
3. Name it something like `Dallas United Website`.
4. For the use case, choose the Instagram one: **"Manage messaging & content on Instagram"**.
5. If it asks for an app type, choose **Business**. Finish creating the app.

### 3. Get the access token
1. In the app dashboard, open **Instagram → API setup with Instagram login**.
2. Under **Generate access tokens**, click **Add account** and log in with the **club's** Instagram account.
   - If Meta says the account needs a role, go to **App roles → Roles**, add the club account as an **Instagram tester**, then accept the invite in Instagram (**Settings → Apps and websites → Tester invites**).
3. Click **Generate token** next to the club account and copy the long token.

Treat this token like a password. Don't put it in the website files, a message or a screenshot. It only goes into Cloudflare in Part 2.

The app can stay in **Development** mode. Because it only reads the club's own account, it doesn't need Meta's app review.

---

## Part 2: Cloudflare

### 4. Create the storage
1. Sign up at **dash.cloudflare.com** (the free plan is enough).
2. Go to **Storage & Databases → KV → Create**.
3. Name it `dallas-united-instagram` and create it.

### 5. Create the Worker
1. Go to **Workers & Pages → Create → Create Worker**.
2. Name it `dallas-united-instagram` and click **Deploy**.
3. Click **Edit code**, delete everything in the editor, paste in the full contents of `worker.js` from this folder, and click **Deploy**.

### 6. Connect the storage
In the Worker, open **Settings → Bindings → Add → KV namespace**:
- Variable name: `IG` (exactly this, in capitals)
- KV namespace: `dallas-united-instagram`

### 7. Add the secrets and settings
In the Worker, open **Settings → Variables and Secrets** and add:

| Name | Type | Value |
|---|---|---|
| `IG_TOKEN` | Secret | the token from step 3 |
| `ADMIN_KEY` | Secret | any long random text you make up (used to force a refresh) |
| `ALLOWED_ORIGINS` | Text | your website address, e.g. `https://dallasunitedfc.com`. Use `*` while testing. |
| `POST_COUNT` | Text | `12` (how many posts to fetch) |

Click **Deploy** after adding them.

### 8. Run it every hour
In the Worker, open **Settings → Trigger events (Cron Triggers) → Add** and enter:

```
0 * * * *
```

This gets new posts every hour. Every week it also renews the Instagram key, so the key never runs out.

---

## Part 3: Connect the website

### 9. Test it
Open the Worker's address, shown at the top of the Worker page. It looks like:

```
https://dallas-united-instagram.<your-name>.workers.dev
```

You should see text starting with `{"username":"...` followed by the posts. If you see an `error` message, check the troubleshooting section below.

To pull new posts immediately, without waiting for the hourly run, open:

```
https://dallas-united-instagram.<your-name>.workers.dev/refresh?key=YOUR_ADMIN_KEY
```

### 10. Paste the address into Admin
Go to **Admin → Homepage → Instagram → Live Instagram feed link**, paste the Worker address and save.

The home page grid now shows the real posts:
- Videos and reels play silently when you hover over them on a computer, or when they scroll into view on a phone.
- Hovering shows the caption, likes, comments and date.
- Clicking a post opens it on Instagram.

If the feed is ever down, the site shows the posts you added by hand in Admin, so the section never breaks.

---

## Troubleshooting

- **"No Instagram token"**: the `IG_TOKEN` secret is missing or misspelled.
- **"Instagram error … OAuth" or "Session has expired"**: generate a new token (step 3), replace the `IG_TOKEN` secret, click **Deploy**, then open the `/refresh?key=…` link once. The Worker notices the new token by itself.
- **The page loads but the grid doesn't change**: check `ALLOWED_ORIGINS` matches your site address exactly (with `https://` and no slash at the end), or set it to `*`.
- **A reel shows a picture but doesn't play**: Instagram doesn't share the video file for posts that use songs from its music library. The post still shows its cover and opens on Instagram.

## Using the command line instead (optional)
If you prefer Wrangler, put your KV id in `wrangler.toml`, then run:

```
npx wrangler secret put IG_TOKEN
npx wrangler secret put ADMIN_KEY
npx wrangler deploy
```
