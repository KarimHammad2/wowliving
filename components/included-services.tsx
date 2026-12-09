import { serviceRows } from '@/lib/site'
import { ServicePill } from './service-pill'

export function IncludedServices() {
  return (
    <section className="included-services">
      <h2><span>wow</span> services inbegriffen</h2>
      <div className="service-rows">
        {serviceRows.map((row) => (
          <div className="service-row" key={row[0]}>
            {row.map((service) => <ServicePill key={service}>{service}</ServicePill>)}
          </div>
        ))}
      </div>
    </section>
  )
}
