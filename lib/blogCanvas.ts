/* -------------------------------------------------------------------------- */
/*  Shared "blog canvas" — used by BOTH the Content Studio editor             */
/*  (components/RichTextEditor.tsx) and the published article                 */
/*  (components/BlogContent.tsx), so what you place in the editor shows up    */
/*  at the same width, with the same typography and the same image positions. */
/* -------------------------------------------------------------------------- */

/** Width of the article column on the blog page — and of the editor canvas. */
export const BLOG_CANVAS_WIDTH = 704 // px (44rem)

/** Block elements used to anchor free images to the text around them. */
const BLOCK_SELECTOR = 'p, h1, h2, h3, h4, h5, h6, ul, ol, blockquote, table, pre, div:not(.free-img-wrapper)'

/** Visible text blocks inside the canvas (images excluded), in document order. */
export function getTextBlocks(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(BLOCK_SELECTOR)).filter(
    (el) =>
      !el.closest('.free-img-wrapper') &&
      el.offsetParent !== null &&
      // only leaf-ish blocks: skip wrappers that just contain other blocks
      !el.querySelector(BLOCK_SELECTOR),
  )
}

/**
 * Records, on every free image, which text block sits just above it
 * (data-after="index"). On phones, where the column is narrower than the
 * canvas, the image is then placed in the text flow right after that block.
 */
export function anchorFreeImages(root: HTMLElement) {
  const blocks = getTextBlocks(root)
  root.querySelectorAll<HTMLElement>('.free-img-wrapper').forEach((img) => {
    const top = img.offsetTop
    let anchor = -1
    blocks.forEach((b, i) => {
      if (b.offsetTop <= top) anchor = i
    })
    img.dataset.after = String(anchor)
  })
}

/** Lowest point reached by any free image, so the canvas can grow to fit it. */
export function freeImagesBottom(root: HTMLElement) {
  let bottom = 0
  root.querySelectorAll<HTMLElement>('.free-img-wrapper').forEach((img) => {
    bottom = Math.max(bottom, img.offsetTop + img.offsetHeight)
  })
  return bottom
}

/*
 * Typography for the article body. Posts are often pasted from Google Docs,
 * which bakes Calibri / 13pt / black / justified styles into every span — the
 * targeted rules below neutralise exactly those, while keeping the formatting
 * added with the Content Studio tools (size, colour, highlight, alignment).
 */
export const blogProseCss = `
.blog-prose {
  position: relative;
  font-family: var(--font-jakarta), system-ui, sans-serif;
  font-size: 18px;
  line-height: 1.85;
  color: #33433e;
  letter-spacing: -0.003em;
  overflow-wrap: break-word;
}

/* neutralise pasted Google Docs / Word inline styles */
.blog-prose * { font-family: inherit !important; white-space: normal !important; }
.blog-prose [style*="line-height"]:not(.free-img-wrapper, h1, h2, h3, h4, h5, h6) { line-height: inherit !important; }
.blog-prose [style*="font-size"][style*="pt"] { font-size: inherit !important; }
.blog-prose [style*="color: rgb(0, 0, 0)"] { color: inherit !important; }
.blog-prose [style*="background-color: transparent"] { background-color: transparent !important; }
.blog-prose [style*="justify"] { text-align: left !important; }
.blog-prose > :first-child { margin-top: 0 !important; }

/* paragraphs */
.blog-prose p { margin: 0 0 1.4em !important; }
.blog-prose p:empty,
.blog-prose p:has(> br:only-child),
.blog-prose p:has(> span:only-child > br:only-child) { display: none; }
.blog-prose br + br { display: none; }

/* headings */
.blog-prose h1, .blog-prose h2, .blog-prose h3, .blog-prose h4, .blog-prose h5, .blog-prose h6 {
  color: #0B1F1A;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.3 !important;
}
.blog-prose :is(h1,h2,h3,h4,h5,h6) [style*="font-weight"] { font-weight: inherit !important; }
.blog-prose :is(h1,h2,h3,h4,h5,h6) [style*="font-style: italic"] { font-style: normal !important; }
.blog-prose :is(h1,h2,h3,h4,h5,h6) [style*="text-decoration"] { text-decoration: none !important; }
/* the page title is already the real <h1>; an <h1> inside a post is usually
   an intro line, so it reads as a refined lead paragraph */
.blog-prose h1 { font-size: 1.28em; font-weight: 500; line-height: 1.6 !important; letter-spacing: -0.012em; margin: 0 0 1.4em; }
.blog-prose h2 {
  font-size: 1.5em;
  margin: 2.2em 0 0.7em;
  padding-top: 1.1em;
  border-top: 1px solid rgba(11, 31, 26, 0.08);
}
.blog-prose h3 { font-size: 1.22em; margin: 1.9em 0 0.55em; }
.blog-prose h4 { font-size: 1.05em; margin: 1.6em 0 0.5em; }
.blog-prose h5, .blog-prose h6 {
  font-size: 0.8em;
  margin: 1.6em 0 0.5em;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #075E54;
}

/* inline */
.blog-prose strong, .blog-prose b:not([style*="font-weight:normal"]):not([style*="font-weight: normal"]) { font-weight: 650; color: #0B1F1A; }
.blog-prose a {
  color: #075E54;
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: rgba(7, 94, 84, 0.35);
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}
.blog-prose a:hover { text-decoration-color: #075E54; }

/* buttons added with the Content Studio "Button" tool (lib/blogButton.ts) */
.blog-prose p.blog-btn-row { margin: 1.8em 0 !important; text-align: center; }
.blog-prose p.blog-btn-row:only-child { margin: 0 !important; }
.blog-prose .blog-btn-row[data-align="left"] { text-align: left; }
.blog-prose .blog-btn-row[data-align="right"] { text-align: right; }
.blog-prose .blog-btn-row .blog-btn {
  display: inline-block;
  box-sizing: border-box;
  max-width: 100%;
  padding: 0.75em 1.7em;
  border: 2px solid var(--btn-bg, #075E54);
  border-radius: 10px;
  background: var(--btn-bg, #075E54);
  color: var(--btn-fg, #ffffff);
  font-size: 16px;
  font-weight: 650;
  line-height: 1.35;
  text-align: center;
  text-decoration: none;
  transition: filter 0.2s;
}
.blog-prose .blog-btn-row .blog-btn:hover { filter: brightness(0.92); }
.blog-prose .blog-btn-row .blog-btn:focus-visible { outline: 3px solid var(--btn-bg, #075E54); outline-offset: 3px; }
.blog-prose .blog-btn-row .blog-btn[data-variant="outline"] { background: transparent; color: var(--btn-bg, #075E54); }
.blog-prose .blog-btn-row .blog-btn[data-size="small"] { font-size: 14px; padding: 0.55em 1.3em; }
.blog-prose .blog-btn-row .blog-btn[data-size="large"] { font-size: 19px; padding: 0.85em 2.1em; }
.blog-prose .blog-btn-row .blog-btn[data-size="full"] { display: block; width: 100%; }
.blog-prose code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace !important;
  font-size: 0.88em;
  background: #eef2ef;
  padding: 0.15em 0.4em;
  border-radius: 4px;
}

/* lists */
.blog-prose ul, .blog-prose ol { margin: 0 0 1.5em !important; padding-inline-start: 1.4em !important; }
.blog-prose ul { list-style: disc; }
.blog-prose ol { list-style: decimal; }
.blog-prose li { margin: 0 0 0.55em !important; padding-left: 0.3em; }
.blog-prose li::marker { color: #25a06a; font-weight: 600; }
.blog-prose li > p { margin: 0 !important; }
.blog-prose li > ul, .blog-prose li > ol { margin: 0.55em 0 0 !important; }

/* quotes */
.blog-prose blockquote {
  margin: 2em 0;
  padding: 0.2em 0 0.2em 1.3em;
  border-left: 3px solid #25D366;
  color: #0B1F1A;
  font-size: 1.08em;
  font-style: italic;
}
.blog-prose blockquote p:last-child { margin-bottom: 0 !important; }

/* images placed inline with the text */
.blog-prose img {
  display: block;
  max-width: 100%;
  height: auto;
  margin: 2.2em auto;
  border-radius: 10px;
}

/* images placed freely on the canvas (dragged / resized / rotated) */
.blog-prose .free-img-wrapper { position: absolute; z-index: 5; }
.blog-prose .free-img-wrapper img { margin: 0; max-width: none; width: 100%; height: 100%; }

/* narrow screens: free images join the text flow, right after the
   paragraph they sat next to on the canvas */
.blog-prose.is-flow .free-img-wrapper {
  position: static !important;
  transform: none !important;
  max-width: 100% !important;
  height: auto !important;
  margin: 1.8em auto !important;
}
.blog-prose.is-flow .free-img-wrapper img { height: auto; }

.blog-prose hr { margin: 3em 0; border: 0; border-top: 1px solid rgba(11, 31, 26, 0.1); }
.blog-prose table {
  width: 100%;
  margin: 2em 0;
  border-collapse: collapse;
  font-size: 0.9em;
  display: block;
  overflow-x: auto;
}
.blog-prose th, .blog-prose td { padding: 0.7em 0.9em; border-bottom: 1px solid rgba(11, 31, 26, 0.1); vertical-align: top; }
.blog-prose th { font-weight: 650; color: #0B1F1A; border-bottom-color: rgba(11, 31, 26, 0.2); }
.blog-prose td p, .blog-prose th p { margin: 0 !important; }
`
