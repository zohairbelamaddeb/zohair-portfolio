import { techIcon } from '../../data/techIcons'

// Logo d'une technologie (voir data/techIcons.js). La taille se règle avec className (ex. "size-10").
export default function TechIcon({ name, className = 'size-10' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: techIcon(name) }}
    />
  )
}
