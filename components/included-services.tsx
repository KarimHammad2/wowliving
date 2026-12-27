'use client'

import { useEffect, useRef, useState } from 'react'
import { includedServices, serviceRows } from '@/lib/site'
import { useLocale } from './locale-provider'
import { ServicePill } from './service-pill'

export function IncludedServices() {
  const { language } = useLocale()
  const services = includedServices[language]
  const [open, setOpen] = useState<string | null>(null)
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(null)
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(null)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <section className="included-services" ref={rootRef}>
      <h2>
        <span>wow</span> {language === 'EN' ? 'services included' : 'services inbegriffen'}
      </h2>
      <div className="service-rows">
        {serviceRows.flat().map((service) => {
          const item = services[service]
          return (
            <ServicePill
              key={service}
              id={service.replace(/\s+/g, '-').toLowerCase()}
              label={item.label}
              description={item.description}
              open={open === service}
              onToggle={() => setOpen((current) => (current === service ? null : service))}
            />
          )
        })}
      </div>
    </section>
  )
}
