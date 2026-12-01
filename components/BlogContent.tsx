'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { BLOG_CANVAS_WIDTH, blogProseCss, freeImagesBottom, getTextBlocks } from '@/lib/blogCanvas'

/* -------------------------------------------------------------------------- */
/*  Article body                                                              */
/*  • Wide screens: rendered on a canvas exactly as wide as the Content       */
/*    Studio editor, so text wraps the same and free images sit at the very   */
/*    same position they were placed in the editor.                           */
/*  • Narrow screens: free images join the text flow, right after the         */
/*    paragraph they sat next to in the editor.                               */
/* -------------------------------------------------------------------------- */

export default function BlogContent({ content }: { content: string }) {
  const outerRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isFlow, setIsFlow] = useState(false)

  // Pick canvas vs. flow layout from the space actually available
  useEffect(() => {
    const outer = outerRef.current
    if (!outer) return
    const update = () => setIsFlow(outer.clientWidth < BLOG_CANVAS_WIDTH)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(outer)
    return () => ro.disconnect()
  }, [])

  useLayoutEffect(() => {
    const root = containerRef.current
    if (!root) return

    // Open links inside the blog content in a new tab
    root.querySelectorAll('a').forEach((link) => {
      link.setAttribute('target', '_blank')
      link.setAttribute('rel', 'noopener noreferrer')
    })

    const images = Array.from(root.querySelectorAll<HTMLElement>('.free-img-wrapper'))
    if (images.length === 0) return

    if (isFlow) {
      // Move each free image right after the text block it was anchored to
      const blocks = getTextBlocks(root)
      // bottom-most first, so images sharing an anchor keep their top-to-bottom order
      images.sort((a, b) => parseFloat(b.style.top || '0') - parseFloat(a.style.top || '0'))
      images.forEach((img) => {
        const index = Number(img.dataset.after ?? blocks.length - 1)
        const block = index >= 0 ? blocks[index] : null
        if (!block) {
          if (index < 0) root.prepend(img)
          else root.append(img)
          return
        }
        // never drop an image inside a list item — place it after the list
        let target: Element = block
        let list = block.closest('ul, ol')
        while (list && root.contains(list)) {
          target = list
          list = list.parentElement?.closest('ul, ol') ?? null
        }
        target.after(img)
      })
      root.style.minHeight = ''
    } else {
      // Grow the canvas so images placed below the text are not cut off
      root.style.minHeight = `${freeImagesBottom(root)}px`
    }
  }, [content, isFlow])

  return (
    <div ref={outerRef} className="w-full">
      <style>{blogProseCss}</style>
      <div
        // re-create the DOM when the layout mode changes so images start from
        // their saved canvas positions every time
        key={isFlow ? 'flow' : 'canvas'}
        ref={containerRef}
        className={`blog-prose ${isFlow ? 'is-flow w-full' : ''}`}
        style={isFlow ? undefined : { width: BLOG_CANVAS_WIDTH, maxWidth: '100%' }}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  )
}
