import { WowButton } from './wow-button'

const placeholder = 'Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt.'

export const listingFaq = [
  ['Lorem ipsum dolor sit amet?', 'Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt.'],
  ['Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt.?', 'Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget bibendum sodales, augue velit cursus nunc'],
  ['Lorem ipsum dolor sit amet?', 'Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus.'],
  ['Nullam quis ante. Etiam sit amet orcius tincidunt?', placeholder],
  ['Lorem ipsum dolor sit amet?', 'Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium.'],
] as const

export function FAQPreview() {
  return (
    <section className="faq-preview">
      <h2><span>Die Häufigsten 5 Fragen</span> rundum unsere Apartements.</h2>
      <div className="faq-list">
        {listingFaq.map(([question, answer], index) => (
          <article className="faq-item" key={`${question}-${index}`}>
            <h3>{question}</h3>
            <p>{answer}</p>
          </article>
        ))}
      </div>
      <WowButton href="/faq">Alle Q&amp;A Fragen</WowButton>
    </section>
  )
}
