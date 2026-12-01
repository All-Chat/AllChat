'use client'

import { useEffect, useRef } from 'react'

/* -------------------------------------------------------------------------- */
/*  Article body typography                                                    */
/*  Posts are often pasted from Google Docs / Word, which bakes inline styles  */
/*  (Calibri 13pt, black, justified, zero margins, empty <p><br></p> spacers)  */
/*  into every span. The rules below override those inline styles so every     */
/*  post renders in the site font with consistent, comfortable spacing —      */
/*  while keeping bold, italic and links that the writer used.                 */
/* -------------------------------------------------------------------------- */

const proseCss = `
.blog-prose {
  font-family: var(--font-jakarta), system-ui, sans-serif;
  font-size: 17.5px;
  line-height: 1.85;
  color: #33433e;
  letter-spacing: -0.003em;
  overflow-wrap: break-word;
}
@media (min-width: 640px) { .blog-prose { font-size: 18.5px; } }

/* neutralise pasted inline styles */
.blog-prose * {
  font-family: inherit !important;
  font-size: inherit !important;
  line-height: inherit !important;
  color: inherit !important;
  background-color: transparent !important;
  white-space: normal !important;
  text-align: left !important;
  letter-spacing: inherit !important;
}
.blog-prose > :first-child { margin-top: 0 !important; }

/* paragraphs */
.blog-prose p { margin: 0 0 1.4em !important; }
.blog-prose p:empty,
.blog-prose p:has(> br:only-child),
.blog-prose p:has(> span:only-child > br:only-child) { display: none; }
.blog-prose br + br { display: none; }

/* headings */
.blog-prose h1, .blog-prose h2, .blog-prose h3, .blog-prose h4, .blog-prose h5, .blog-prose h6 {
  color: #0B1F1A !important;
  font-weight: 700 !important;
  letter-spacing: -0.02em !important;
  line-height: 1.3 !important;
}
.blog-prose :is(h1,h2,h3,h4,h5,h6) * {
  font-weight: inherit !important;
  font-style: normal !important;
  text-decoration: none !important;
  color: inherit !important;
}
/* the page title is already the real <h1>; an <h1> inside the post is
   usually an intro line, so render it as a refined lead paragraph */
.blog-prose h1 {
  font-size: 1.28em !important;
  font-weight: 500 !important;
  line-height: 1.6 !important;
  letter-spacing: -0.012em !important;
  margin: 0 0 1.4em !important;
}
.blog-prose h2 {
  font-size: 1.5em !important;
  margin: 2.2em 0 0.7em !important;
  padding-top: 1.1em;
  border-top: 1px solid rgba(11, 31, 26, 0.08);
}
.blog-prose h3 { font-size: 1.22em !important; margin: 1.9em 0 0.55em !important; }
.blog-prose h4 { font-size: 1.05em !important; margin: 1.6em 0 0.5em !important; }
.blog-prose h5, .blog-prose h6 {
  font-size: 0.8em !important;
  margin: 1.6em 0 0.5em !important;
  text-transform: uppercase;
  letter-spacing: 0.12em !important;
  color: #075E54 !important;
}

/* inline */
.blog-prose strong, .blog-prose b { font-weight: 650; color: #0B1F1A !important; }
.blog-prose a {
  color: #075E54 !important;
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: rgba(7, 94, 84, 0.35);
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
  transition: text-decoration-color .2s;
}
.blog-prose a:hover { text-decoration-color: #075E54; }
.blog-prose code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace !important;
  font-size: 0.88em !important;
  background: #eef2ef !important;
  padding: 0.15em 0.4em;
  border-radius: 4px;
}

/* lists */
.blog-prose ul, .blog-prose ol {
  margin: 0 0 1.5em !important;
  padding-inline-start: 1.4em !important;
}
.blog-prose ul { list-style: disc; }
.blog-prose ol { list-style: decimal; }
.blog-prose li { margin: 0 0 0.55em !important; padding-left: 0.3em; list-style-type: inherit !important; }
.blog-prose li::marker { color: #25a06a; font-weight: 600; }
.blog-prose li > p { margin: 0 !important; }
.blog-prose li > ul, .blog-prose li > ol { margin: 0.55em 0 0 !important; }

/* quotes */
.blog-prose blockquote {
  margin: 2em 0 !important;
  padding: 0.2em 0 0.2em 1.3em !important;
  border-left: 3px solid #25D366;
  color: #0B1F1A !important;
  font-size: 1.08em !important;
  font-style: italic;
}
.blog-prose blockquote p:last-child { margin-bottom: 0 !important; }

/* media & misc */
.blog-prose img {
  display: block;
  max-width: 100%;
  height: auto;
  margin: 2.2em auto !important;
  border-radius: 10px;
  border: 1px solid rgba(11, 31, 26, 0.08);
}
.blog-prose hr { margin: 3em 0 !important; border: 0; border-top: 1px solid rgba(11, 31, 26, 0.1); }
.blog-prose table {
  width: 100%;
  margin: 2em 0 !important;
  border-collapse: collapse;
  font-size: 0.9em !important;
  display: block;
  overflow-x: auto;
}
.blog-prose th, .blog-prose td {
  padding: 0.7em 0.9em !important;
  border-bottom: 1px solid rgba(11, 31, 26, 0.1);
  vertical-align: top;
}
.blog-prose th { font-weight: 650; color: #0B1F1A !important; border-bottom-color: rgba(11, 31, 26, 0.2); }
.blog-prose td p, .blog-prose th p { margin: 0 !important; }
`

export default function BlogContent({ content }: { content: string }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (containerRef.current) {
      // Open links inside the blog content in a new tab
      const links = containerRef.current.querySelectorAll('a')
      links.forEach((link) => {
        link.setAttribute('target', '_blank')
        link.setAttribute('rel', 'noopener noreferrer')
      })
    }
  }, [content])

  return (
    <>
      <style>{proseCss}</style>
      <div
        ref={containerRef}
        className="blog-prose relative w-full"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </>
  )
}
