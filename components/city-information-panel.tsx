import { CityStatistics } from './city-statistics'

export function CityInformationPanel({ paragraphs }: { paragraphs: string[] }) {
  return (
    <section className="city-info" aria-label="Stadtinformationen">
      <CityStatistics />
      <div className="city-description">
        {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </section>
  )
}
