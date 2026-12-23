# LaneBook website

Static Astro site. English (US) is at the root and German is under `/de/`. The site uses local WebP derivatives of the LaneBook App Store screenshots.

## Local preview

Use Node.js 24.

```sh
npm ci
npm run build
npm run preview
```

[English preview](http://127.0.0.1:4321/lanebook-website/) · [German preview](http://127.0.0.1:4321/lanebook-website/de/). Both languages provide `support/`, `privacy/`, `terms/`, and `imprint/`.

## GitHub Pages

1. Finalize the two privacy notices in `src/content/`. Enter the confirmed operator, support and privacy contact, and effective date in `src/content/release.json`. Set `privacyApproved` only after the actual privacy text has been approved. Leave `appStoreUrl` empty until the public App Store listing is live.
2. After owner approval, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. Set the repository Actions variable `LANEBOOK_PUBLISH` to `true`.
3. Push the approved version to `main` or run **Deploy LaneBook to GitHub Pages** manually from `main`. Later pushes to `main` rebuild and deploy automatically. The workflow checks both versions of every required page over HTTPS after deployment.
4. The default Pages address is `https://dustncodes.github.io/lanebook-website/`. For a custom domain later, configure it in GitHub Pages and DNS, enable HTTPS, and redeploy. The workflow reads the actual origin and base path from Pages. Update the iOS app and App Store URLs if their public addresses change.

To preview a domain at the root locally, set `SITE_BASE=/` and `SITE_ORIGIN` to the intended HTTPS origin for both build and preview. [GitHub Pages workflow docs](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
