# SEO implementation guide

## Existing SEO audit
- Both HTML pages have a title and description, but the description says “aspiring” and both pages use the name in surname-first order.
- The pages lack canonical URLs, Open Graph metadata, Twitter Card metadata, robots directives, and Person JSON-LD.
- The React pages have a single H1 and multiple H2/H3 elements. Improve visible name consistency by keeping a name-first professional identity in the title, intro, and metadata.
- Project images have generic alt text based on project titles rather than descriptive text.
- There are two indexable HTML entry points (`index.html` and `portfolio.html`) with overlapping content.
- Mobile viewport metadata and responsive CSS already exist.
- No `robots.txt`, `sitemap.xml`, or `.nojekyll` file was present; these files have now been added.

## Deployment assumptions
- GitHub Pages URL: `https://vamsiakkisetty.github.io/my-portfolio-/`
- LinkedIn: `https://www.linkedin.com/in/vamsi-akkisetty-08bb02382/`
- GitHub: `https://github.com/vamsiakkisetty`

Replace these URLs if the deployed repository or GitHub profile differs.

## Required HEAD metadata for index.html

```html
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
<meta name="googlebot" content="index, follow" />
<meta name="theme-color" content="#0d0f10" />
<meta name="description" content="Vamsi Akkisetty is a Python Full Stack Developer skilled in Python, Django, HTML5, CSS3, JavaScript, jQuery, Bootstrap, SQL, and MySQL." />
<meta name="author" content="Vamsi Akkisetty" />
<title>Vamsi Akkisetty | Python Full Stack Developer</title>
<link rel="canonical" href="https://vamsiakkisetty.github.io/my-portfolio-/" />

<meta property="og:type" content="profile" />
<meta property="og:locale" content="en_US" />
<meta property="og:site_name" content="Vamsi Akkisetty Portfolio" />
<meta property="og:title" content="Vamsi Akkisetty | Python Full Stack Developer" />
<meta property="og:description" content="Explore Vamsi Akkisetty's Python and Django portfolio, technical skills, projects, education, and professional profiles." />
<meta property="og:url" content="https://vamsiakkisetty.github.io/my-portfolio-/" />
<meta property="og:image" content="https://vamsiakkisetty.github.io/my-portfolio-/assets/vamsi.jpg" />

<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Vamsi Akkisetty | Python Full Stack Developer" />
<meta name="twitter:description" content="Explore Vamsi Akkisetty's Python and Django portfolio, technical skills, projects, education, and professional profiles." />
<meta name="twitter:image" content="https://vamsiakkisetty.github.io/my-portfolio-/assets/vamsi.jpg" />

<link rel="preconnect" href="https://unpkg.com" crossorigin />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
```

## Required HEAD metadata for portfolio.html

Use the same metadata structure, but a unique title and description:

```html
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
<meta name="description" content="View the portfolio and technical projects of Vamsi Akkisetty, a Python Full Stack Developer using Python, Django, HTML5, CSS3, JavaScript, and SQL." />
<title>Vamsi Akkisetty Portfolio | Python and Django Developer</title>
<link rel="canonical" href="https://vamsiakkisetty.github.io/my-portfolio-/portfolio.html" />
<meta property="og:type" content="profile" />
<meta property="og:title" content="Vamsi Akkisetty Portfolio" />
<meta property="og:url" content="https://vamsiakkisetty.github.io/my-portfolio-/portfolio.html" />
<meta property="og:image" content="https://vamsiakkisetty.github.io/my-portfolio-/assets/vamsi.jpg" />
<meta name="twitter:card" content="summary_large_image" />
```

## Person JSON-LD

Place this in both HTML pages inside `<head>`:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Vamsi Akkisetty",
  "alternateName": "Akkisetty Vamsi",
  "url": "https://vamsiakkisetty.github.io/my-portfolio-/",
  "image": "https://vamsiakkisetty.github.io/my-portfolio-/assets/vamsi.jpg",
  "jobTitle": "Python Full Stack Developer",
  "description": "Vamsi Akkisetty is a Python Full Stack Developer pursuing a B.Tech in Computer Science and Engineering.",
  "alumniOf": {
    "@type": "CollegeOrUniversity",
    "name": "Sir Venkateswara Perumal College of Engineering and Technology"
  },
  "knowsAbout": ["Python", "Django", "HTML5", "CSS3", "JavaScript", "jQuery", "Bootstrap", "SQL", "MySQL"],
  "sameAs": [
    "https://www.linkedin.com/in/vamsi-akkisetty-08bb02382/",
    "https://github.com/vamsiakkisetty"
  ]
}
</script>
```

## React content improvements

- In the brand and intro, prefer `Vamsi Akkisetty` instead of only `Akkisetty Vamsi`.
- Add a GitHub link next to LinkedIn: `https://github.com/vamsiakkisetty`.
- Set profile image props to `loading="eager"`, `fetchPriority="high"`, `width="..."`, and `height="..."` only after confirming the actual asset dimensions.
- Set project image props to `loading="lazy"`, `decoding="async"`, and descriptive alt text.
- Keep the existing React, CSS, and project content unchanged.

## Publishing

1. Commit `robots.txt`, `sitemap.xml`, `.nojekyll`, and the HTML metadata updates.
2. Push to the repository branch configured for GitHub Pages.
3. In GitHub, open **Settings > Pages**.
4. Select the correct branch and `/ (root)` folder, then save.
5. Wait for the Pages deployment and open the public URL.

## Google Search Console

1. Open Google Search Console and add a property using the complete GitHub Pages URL prefix: `https://vamsiakkisetty.github.io/my-portfolio-/`.
2. Verify ownership using the recommended HTML file or tag method.
3. Submit `https://vamsiakkisetty.github.io/my-portfolio-/sitemap.xml` under **Sitemaps**.
4. Inspect the homepage and `portfolio.html` under **URL Inspection**.
5. Use **Request indexing** after correcting any reported issues.
6. In **Search results > Performance**, monitor impressions, clicks, position, and queries for the name and professional terms.
7. Recheck after deployments and keep LinkedIn, GitHub, and portfolio name/title information consistent.

Google may take time to discover and process the pages. Rankings and Knowledge Panel appearance cannot be guaranteed.
