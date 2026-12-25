import { Link } from 'react-router-dom'

// Content in src/data can contain markdown-style links: "see our [SEO services](/services/seo)"
// and **bold** text. Internal paths render as router <Link>s (crawlable <a href>),
// external URLs open in a new tab.
const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g
const TOKEN_RE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g

const defaultClass = 'font-semibold text-brand-blue underline decoration-brand-blue/30 underline-offset-2 hover:decoration-brand-blue transition-colors'

export default function RichText({ text, linkClassName = defaultClass }) {
  if (!text || (!text.includes('](') && !text.includes('**'))) return text

  const parts = []
  let last = 0
  for (const match of text.matchAll(TOKEN_RE)) {
    const [whole, label, href, bold] = match
    if (match.index > last) parts.push(text.slice(last, match.index))
    if (bold !== undefined) {
      parts.push(<strong key={match.index} className="font-semibold text-navy"><RichText text={bold} linkClassName={linkClassName} /></strong>)
    } else {
      parts.push(
        href.startsWith('/') ? (
          <Link key={match.index} to={href} className={linkClassName}>{label}</Link>
        ) : (
          <a key={match.index} href={href} target="_blank" rel="noopener noreferrer" className={linkClassName}>{label}</a>
        ),
      )
    }
    last = match.index + whole.length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

// Plain-text version for meta tags and JSON-LD, where markup is not allowed
export const stripLinks = (text = '') => text.replace(LINK_RE, '$1').replace(/\*\*([^*]+)\*\*/g, '$1')
