const opening = [
  'It’s time, our first podcast episode is out with Raphael Amrein (co-owner) and Dominic Meyer (founder). In the future we will regularly publish new episodes on the subject of serviced apartments. The first episode is about the process of founding WOW Living, Raphael joining the company and the opening of our first apartment building.',
  'In the future we will also interview guests from the industry and pick up on important topics within the real estate industry and especially the field of serviced living. Do you have any topics you would like to hear more about? Give us a comment or wright us a message.',
  'This is our first episode in a foreign language, so thank you for indulging us, we will improve.',
]

export const podcastEpisodes = [
  {
    number: 1,
    title: 'WOW Living Opening (EN Version)',
    paragraphs: opening,
  },
  {
    number: 2,
    title: 'WOW Untermiete (DE Version)',
    paragraphs: opening,
  },
  {
    number: 3,
    title: 'What is a Serviced Apartment? (EN Version)',
    paragraphs: [
      'In our third episode we talk about our main product and our great love of serviced apartments. We try to explain everything you need to know based on our personal experience and know-how from over 10 years.',
    ],
  },
  {
    number: 4,
    title: 'We love furniture (EN Version)',
    paragraphs: [
      'A very important part of a serviced apartment is the furniture. Many factors must always be considered. That’s why we work with long-term partners. Ahmad Touhami from Swiss Legacy Consulting GmbH is the best in his field. He has already completely furnished many thousands of apartments. Many stories and legacies have come together over the years.',
      'In the future, too, we will always look for the best solutions for our serviced apartments so that our guests feel at home.',
    ],
  },
] as const

export const podcastCopy = {
  DE: {
    title: 'Living in a Podcast',
    lead: 'Ein Podcast über Serviced Apartments. Wir interviewen Gäste aus der Branche und greifen wichtige Themen der Immobilienbranche und insbesondere des Serviced Living auf.',
    more: 'Erfahre mehr über uns',
    heroAlt: 'Raphael Amrein und Dominic Meyer bei der Aufnahme von Living in a Podcast',
  },
  EN: {
    title: 'Living in a Podcast',
    lead: 'A podcast about serviced apartments. We interview guests from the industry and discuss important topics in the real estate sector, particularly related to serviced living.',
    more: 'Learn more about us',
    heroAlt: 'Raphael Amrein and Dominic Meyer recording Living in a Podcast',
  },
} as const
