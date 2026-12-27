const LINK = /<a\b[^>]*?href=["'](?:https?:\/\/(?:www\.)?allchat\.in)?\/blogs?\/([^"'/?#]+)[^"']*["'][^>]*>([\s\S]*?)<\/a>/gi;

/** A link to a blog post that does not exist (yet) becomes normal text. It is a link again once that post is there. */
export const dropDeadLinks = (html: string, slugs: Set<string>) => html.replace(LINK, (all, slug, text) => (slugs.has(slug) ? all : text));

/** The writer of a post can paste own search facts. True when they describe the article already. */
export const describesArticle = (markup: string) => /"@type"\s*:\s*(\[[^\]]*)?"(Blog|News|Tech)?(Posting|Article)"/.test(markup);
