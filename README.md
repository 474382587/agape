# agapeconsulting.ca

Next.js site in English and Chinese, exported as plain HTML and hosted on GitHub Pages.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # writes ./out
    npm run preview  # serves ./out

## Where to change things

| To change | Edit |
|---|---|
| Phone, email, company name | `content/site.ts` |
| English text | `content/en.ts` |
| Chinese text | `content/zh.ts` |
| Pictures | add the file to `assets/images`, then name it in `content/images.ts` |
| Colours and layout | `app/globals.css` |

## Add a case study

Add an entry with the same `slug` to `cases` in both `content/en.ts` and `content/zh.ts`.
The page, the cards on the home and Case studies pages, and the sitemap entry are created from it. Cases appear in the order you list them.

## Publishing

Pushing to `main` builds and publishes the site. In GitHub, Settings > Pages > Source must be set to **GitHub Actions**.
