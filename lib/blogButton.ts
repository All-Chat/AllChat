/* Buttons placed inside the blog content by the Content Studio editor.
   Saved as <p class="blog-btn-row"><a class="blog-btn">…</a></p>; the look
   lives in blogProseCss (lib/blogCanvas.ts). */

export interface BlogButton {
  text: string
  url: string
  color: string // #rrggbb
  variant: 'filled' | 'outline'
  size: 'small' | 'medium' | 'large' | 'full'
  align: 'left' | 'center' | 'right'
}

export const BLOG_BUTTON_COLORS = [
  { name: 'Dark green', value: '#075E54' },
  { name: 'Green', value: '#25D366' },
  { name: 'Blue', value: '#2563eb' },
  { name: 'Red', value: '#dc2626' },
  { name: 'Orange', value: '#f97316' },
  { name: 'Black', value: '#111827' },
]

export const DEFAULT_BLOG_BUTTON: BlogButton = {
  text: '',
  url: '',
  color: '#075E54',
  variant: 'filled',
  size: 'medium',
  align: 'center',
}

/** Colour variables for a button; picks dark or white text, whichever reads better. */
export function blogButtonStyle(color: string): Record<string, string> {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(color.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return { '--btn-bg': color, '--btn-fg': luminance > 0.3 ? '#0B1F1A' : '#ffffff' }
}

/** Cleans up a typed link. Returns '' when it is not a safe, usable link. */
export function normalizeButtonUrl(raw: string): string {
  const url = raw.trim()
  if (!url || /\s/.test(url)) return ''
  if (/^(mailto:|tel:)./i.test(url) || /^#./.test(url) || /^\/(?!\/)/.test(url)) return url
  const full = /^https?:\/\//i.test(url) ? url : `https://${url}`
  try {
    const { hostname, username } = new URL(full)
    return !username && (hostname.includes('.') || hostname === 'localhost') ? full : ''
  } catch {
    return ''
  }
}

export function createButtonRow(button: BlogButton): HTMLElement {
  const row = document.createElement('p')
  row.className = 'blog-btn-row'
  row.dataset.align = button.align
  // one solid piece in the editor: Backspace removes the whole button
  row.contentEditable = 'false'

  const link = document.createElement('a')
  link.className = 'blog-btn'
  link.href = button.url
  link.textContent = button.text
  link.dataset.variant = button.variant
  link.dataset.size = button.size
  Object.entries(blogButtonStyle(button.color)).forEach(([k, v]) => link.style.setProperty(k, v))

  row.appendChild(link)
  return row
}

export function readButtonRow(row: HTMLElement): BlogButton {
  const link = row.querySelector<HTMLElement>('.blog-btn')
  return {
    text: link?.textContent ?? '',
    url: link?.getAttribute('href') ?? '',
    color: link?.style.getPropertyValue('--btn-bg').trim() || DEFAULT_BLOG_BUTTON.color,
    variant: (link?.dataset.variant as BlogButton['variant']) || DEFAULT_BLOG_BUTTON.variant,
    size: (link?.dataset.size as BlogButton['size']) || DEFAULT_BLOG_BUTTON.size,
    align: (row.dataset.align as BlogButton['align']) || DEFAULT_BLOG_BUTTON.align,
  }
}

const BLOCKS = 'p, h1, h2, h3, h4, h5, h6, div, ul, ol, table, blockquote, pre, hr'

/** Puts the button on its own line, right after the paragraph holding the cursor. */
export function insertButtonRow(editor: HTMLElement, row: HTMLElement, range: Range | null) {
  const node = range?.endContainer
  // cursor sits between blocks (e.g. right after another button)
  const betweenBlocks =
    node === editor ||
    (node instanceof HTMLElement &&
      !node.closest('ul, ol, table, blockquote') &&
      Array.from(node.children).some((child) => child.matches(BLOCKS)))

  if (!range || !node || !editor.contains(node)) {
    editor.appendChild(row)
  } else if (betweenBlocks) {
    node.insertBefore(row, node.childNodes[range.endOffset] ?? null)
  } else {
    const el = node instanceof HTMLElement ? node : node.parentElement!
    let block = el.closest<HTMLElement>(BLOCKS)

    // never split a list, table or quote: go after the whole thing
    for (let p = block; p && p !== editor; p = p.parentElement) {
      if (p.matches('ul, ol, table, blockquote')) block = p
    }

    if (block && block !== editor && editor.contains(block) && !block.querySelector(BLOCKS)) {
      const isEmpty = block.matches('p, div') && !block.textContent?.trim() && !block.querySelector('img, video, iframe')
      if (isEmpty) block.replaceWith(row)
      else block.after(row)
    } else if (block && block !== editor && block.matches('ul, ol, table, blockquote')) {
      block.after(row)
    } else {
      // loose text directly inside the editor / a wrapper: go to the end of that line
      const parent = block ?? editor
      let last: Node = node
      while (last.parentNode && last.parentNode !== parent) last = last.parentNode
      while (last.nextSibling && !(last.nextSibling instanceof HTMLElement && last.nextSibling.matches(`br, ${BLOCKS}`))) {
        last = last.nextSibling
      }
      parent.insertBefore(row, last.nextSibling)
    }
  }

  // leave a line after the button so writing can continue below it
  if (!row.nextElementSibling || row.nextElementSibling.matches('.free-img-wrapper')) {
    const line = document.createElement('div')
    line.appendChild(document.createElement('br'))
    row.after(line)
  }
}
