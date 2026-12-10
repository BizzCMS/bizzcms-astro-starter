# Changelog

## [Unreleased]

### Added
- First version: home page with the latest posts, paginated blog, post and page templates, featured images and Media library images, SEO title and description, social tags, light and dark mode, 404 page. Reads only published content from BizzCMS with an API key at build time. Netlify settings in `netlify.toml`; works on Vercel and Cloudflare Pages without extra files.
- "Deploy to Netlify" and "Deploy with Vercel" buttons in the README. The Netlify button asks for the BizzCMS settings and creates a build hook named BizzCMS.
- GitHub Pages: workflow `.github/workflows/github-pages.yml` (on push to main, by hand, and on the `bizzcms` repository_dispatch event from the BizzCMS Webhooks plugin). All links go through `src/lib/link.ts`, so the site also works in a sub-folder (`BASE_PATH`, set by the workflow).
