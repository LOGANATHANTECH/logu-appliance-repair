import { Plus } from 'lucide-react'
import { site } from '../siteData'

export function Faq() {
  return (
    <section className="wrap block faq">
      <h2>Common questions</h2>
      {site.faq.map(([question, answer]) => (
        <details key={question}>
          <summary>{question}<Plus/></summary>
          <p>{answer}</p>
        </details>
      ))}
    </section>
  )
}
