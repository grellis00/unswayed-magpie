# Unswayed Magpie

*Reclaim your feed.* A magpie chases every shiny thing — this one doesn't.


A tiny Chrome extension that intercepts Facebook's **algorithmic home feed** and redirects you to a **chronological feed you choose** — All (chronological) by default. Instead of hiding junk after the page loads (the approach tools like F.B. Purity take, which can't catch everything), it asks Facebook for a feed that never contained the junk in the first place.

## Install (unpacked)

1. Open Chrome and go to `chrome://extensions`
2. Turn on **Developer mode** (top-right toggle)
3. Click **Load unpacked**
4. Select this `unswayed-magpie` folder
5. Open `facebook.com` — you'll land on your chosen chronological feed instead of the algorithmic one.

## Choosing your feed

Right-click the Unswayed Magpie icon → **Options** (or `chrome://extensions` → Unswayed Magpie → **Details** → **Extension options**). Pick a filter, then **Save**:

| Filter | What you see | Status |
|--------|--------------|--------|
| **All (chronological)** (default) | Everything you follow — friends, pages, groups — newest first, no algorithm | verified |
| Friends only | Only your friends' posts, newest first | verified |
| Favorites | Only people/pages you've favorited | check |
| Groups | Only your groups | check |
| Pages | Only pages you follow | check |
| Custom URL | Anything — including a non-feed page like `facebook.com/notifications` | — |

All filters use Facebook's URL scheme `facebook.com/?filter=<name>&sk=h_chr`. "verified" filters are confirmed working; "check" filters follow the same pattern and should work. If a "check" filter drops you on the algorithmic feed instead, Facebook may use a different internal name — open that filter from Facebook's own left sidebar, copy the URL, and paste it into the Custom field.

## How it works

The chronological feed is still the home page (path `/`), just with `?sk=h_chr` (and an optional `filter=`). Unswayed Magpie detects when you're on the home page *without* `sk=h_chr` — i.e. the algorithmic feed — and redirects to your chosen feed. Because it only fires when that marker is absent, it won't loop, and it won't fight you if you manually switch filters from Facebook's sidebar. It watches Facebook's in-app navigation too, so clicking the logo to "go home" also lands you on your feed.

## Known limitation

Facebook periodically fights the chronological feed and has, at times, quietly reverted the URL's content back to algorithmic after load — same URL, different posts — which a URL-based redirect can't detect. If that starts happening, the fix moves from redirecting the URL to interacting with Facebook's own feed controls in-page, which is more fragile but content-aware.

## Privacy

No data leaves your browser. The only permission is `storage`, used to remember your chosen feed.
