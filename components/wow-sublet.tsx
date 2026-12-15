import Link from 'next/link'
import { subletQuestions, subletSignupPath, subletSteps } from '@/lib/sublet'
import { SubletCta, SubletHero } from './sublet-hero'
import { SubletVideo } from './sublet-video'
import { WowFooter } from './wow-footer'

export function WowSublet() {
  return (
    <>
      <main className="wow-container sublet-main">
        <SubletHero
          src="/images/sublet-hero.jpg"
          alt="Frau auf einem Bett in einem möblierten Apartment"
          title="Ein geniales Konzept."
          subtitle="Wohnung untervermieten."
        />
        <h1>Deine Wohnung untervermieten.</h1>
        <p className="sublet-lead">
          Wir haben uns darauf spezialisiert, permanente Wohnungen von Mietern bei längeren Abwesenheit, professionell unterzuvermieten.
        </p>
        <SubletCta href={subletSignupPath}>Kontaktiere uns jetzt. Hier deine Wohnung anmelden.</SubletCta>
        <h2 className="sublet-heading">So funktioniert es:</h2>
        <div className="sublet-steps">
          {subletSteps.map(([title, text]) => (
            <article className="sublet-step" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <SubletCta href={subletSignupPath} tight>Kontaktiere uns jetzt. Hier deine Wohnung anmelden.</SubletCta>
        <SubletVideo />
        <h2 className="sublet-heading sublet-heading--center">Noch Fragen?</h2>
        <nav className="sublet-questions" aria-label="Fragen zur Untermiete">
          {subletQuestions.map((item) => (
            <Link key={item.id} href={`/untermiete/fragen#${item.id}`}>
              {item.question}
            </Link>
          ))}
        </nav>
        <SubletCta href="/untermiete/fragen-2">10 weitere Fragen zur Untermiete</SubletCta>
        <WowFooter />
      </main>
    </>
  )
}
