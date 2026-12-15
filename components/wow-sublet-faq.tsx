import type { ReactNode } from 'react'
import type { SubletQuestion } from '@/lib/sublet'
import { WowFooter } from './wow-footer'

export function WowSubletFaq({
  title,
  intro,
  questions,
}: {
  title: string
  intro?: ReactNode
  questions: SubletQuestion[]
}) {
  return (
    <>
      <main className="wow-container sublet-main">
        <h1 className="sublet-faq-title">{title}</h1>
        {intro ? <div className="sublet-faq-intro">{intro}</div> : null}
        <div className="faq-page-list">
          {questions.map((item) => (
            <article className="faq-page-item" id={item.id} key={item.id}>
              <h2>{item.question}</h2>
              <div className="sublet-answer">
                {item.blocks.map((block, index) =>
                  block.type === 'ul' ? (
                    <ul key={index}>
                      {block.items.map((entry) => (
                        <li key={entry}>{entry}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={index}>{block.text}</p>
                  ),
                )}
              </div>
            </article>
          ))}
        </div>
        <WowFooter />
      </main>
    </>
  )
}
