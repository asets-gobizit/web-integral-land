# Integral website

Test address until the domain moves: https://asets-gobizit.github.io/web-integral-land/

The website for www.integral.land: three plain HTML pages with one stylesheet and one small script. There is no build step. GitHub Pages serves the `main` branch as it is, so every push to `main` goes live.

| File | Page |
| --- | --- |
| `index.html` | Overview |
| `land-and-consulting.html` | Integral Land Group |
| `commercial-real-estate.html` | Integral Commercial Group |
| `css/site.css` | All styling |
| `js/site.js` | Moving parts of the Land Group page |
| `images/`, `fonts/` | Photos, logos, icons and the Montserrat font |

The menu, contact section and footer are repeated on all three pages, so change them in all three.

## Still to fill in

- Contact form: put the Zoho Forms iframe where each page says `ZOHO FORM GOES HERE`.
- Text in square brackets, such as `[PHONE]`, `[EMAIL]` and `[BROKER NAME]`.
- Photos: all current photos are samples. Each one has a full version (`name.webp`, 1280 px wide) and a small one (`name-720.webp`).

## Moving to www.integral.land

1. Delete the `robots` line from the top of all three pages.
2. Set the custom domain under Settings > Pages, and update the DNS records.
