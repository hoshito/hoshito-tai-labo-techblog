---
title: 'Starting a Tech Blog'
description: 'I launched the tai-labo tech blog with Astro and Cloudflare Workers. Here is why I chose this setup.'
pubDate: '2026-11-29'
draft: true
---

<!-- TODO: Rewrite in your own words and remove `draft: true` before publishing. -->

I have launched the tai-labo tech blog. I will write here about what I learn and try while building things.

## The setup

- **Site generator**: [Astro](https://astro.build/)
- **Hosting**: Cloudflare Workers (static assets)
- **Domain**: `techblog.tai-labo.com`

I write posts in Markdown. When I push to GitHub, Cloudflare builds and publishes the site automatically.

## Why this setup

1. The main site ([www.tai-labo.com](https://www.tai-labo.com/)) also runs on Cloudflare Workers, so everything is managed in one place.
2. Astro uses TypeScript, which makes it easy to build and customize the site together with AI.
3. Post metadata is type-checked, so mistakes are caught at build time.
