import type { Language } from '@/components/locale-provider'

export const subletSignupPath = '/untermiete/anfrage'

export const subletSignupCopy = {
  DE: {
    heroAlt: 'Möbliertes Apartment zur Untermiete',
    callTitle: 'Keine Lust Felder auszufüllen?',
    callText: '– easy ruf uns an:',
    titleBefore: 'Deine Wohnung zur ',
    titleAccent: 'Untermiete',
    titleAfter: ' anmelden',
    firstName: 'Vorname',
    lastName: 'Nachname*',
    email: 'E-Mail*',
    phone: 'Telefon*',
    address: 'Adresse*',
    zip: 'PLZ*',
    city: 'Ort*',
    rooms: 'Zimmer*',
    area: 'm2',
    beds: 'Betten*',
    rent: 'Miete inkl. NK*',
    floor: 'Stockwerk*',
    facilities: 'Einrichtung',
    elevator: 'Lift',
    balcony: 'Balkon',
    owner: 'Vermieter vorinformiert',
    pleaseSelect: '-- Bitte wählen',
    ownerYes: 'Ja',
    ownerSelf: 'Ich bin Eigentümer:in',
    ownerHelp: 'Ich benötige Hilfe',
    pets: 'Haustiere erlaubt',
    petsYes: 'Ja',
    petsNo: 'Nein',
    petsUnsure: 'Nicht sicher',
    from: 'Untermiete ab*',
    to: 'Untermiete bis*',
    indefinite: 'Unbefristete Untermiete',
    indefiniteHint: 'Ich möchte das Apartment auf unbestimmte Zeit mieten.',
    images: 'Mindestens 6 Bilder im Querformat + Grundriss*',
    comment: 'Kommentar',
    security: 'Sicherheitsfrage',
    securityPrompt: 'Was ist die Summe von Zehn und Zwei?',
    captchaAnswer: 12,
    submit: 'Anmelden',
    successTitle: 'Danke für deine Anmeldung.',
    successText: 'Dein E-Mail-Programm öffnet sich mit den Angaben. Bilder hängst du am besten direkt an die Nachricht an.',
    required: 'Bitte ausfüllen.',
    emailInvalid: 'Bitte eine gültige E-Mail-Adresse eingeben.',
    captchaInvalid: 'Die Antwort ist nicht korrekt.',
    imagesInvalid: 'Bitte mindestens 6 Bilder hochladen.',
    mailSubject: 'Untermiete Anmeldung',
    mailImages: 'Bilder',
    mailImagesHint: 'bitte separat senden',
  },
  EN: {
    heroAlt: 'Furnished apartment for subletting',
    callTitle: "Don't feel like filling out fields?",
    callText: '– easy, just call us:',
    titleBefore: 'Register your apartment for ',
    titleAccent: 'subletting',
    titleAfter: '',
    firstName: 'First name',
    lastName: 'Last name*',
    email: 'E-mail*',
    phone: 'Phone*',
    address: 'Address*',
    zip: 'Postal code*',
    city: 'Location*',
    rooms: 'Room*',
    area: 'm2',
    beds: 'Beds*',
    rent: 'Rent incl. utilities*',
    floor: 'Floor*',
    facilities: 'Furnishings',
    elevator: 'lift',
    balcony: 'balcony',
    owner: 'Landlords informed in advance',
    pleaseSelect: 'Please select',
    ownerYes: 'Yes',
    ownerSelf: 'I am the owner',
    ownerHelp: 'I need help',
    pets: 'Pets allowed',
    petsYes: 'Yes',
    petsNo: 'No',
    petsUnsure: 'Not sure',
    from: 'Sublet from*',
    to: 'Sublet until*',
    indefinite: 'Indefinite sublease',
    indefiniteHint: 'I would like to rent the apartment indefinitely.',
    images: 'At least 6 landscape-format images + floor plan*',
    comment: 'comment',
    security: 'Security question:',
    securityPrompt: 'What is the sum of eight and five?',
    captchaAnswer: 13,
    submit: 'Register',
    successTitle: 'Thank you for registering.',
    successText: 'Your email app will open with the details. Please attach the pictures to the message.',
    required: 'Please fill in this field.',
    emailInvalid: 'Please enter a valid e-mail address.',
    captchaInvalid: 'That answer is not correct.',
    imagesInvalid: 'Please upload at least 6 pictures.',
    mailSubject: 'Sublet registration',
    mailImages: 'Pictures',
    mailImagesHint: 'please send separately',
  },
} as const satisfies Record<Language, Record<string, string | number>>

export const subletSteps = [
  ['Schritt 1', 'Melde deine Wohnung übers Kontaktformular an.'],
  ['Schritt 2', 'Persönliches Gespräch. Alle Details werden erklärt und besprochen.'],
  ['Schritt 3', 'Wir vermarkten deine Wohnung über unser Unternehmens Netzwerk.'],
  ['Schritt 4', 'Wir betreuen deine Wohnung während der Untermiete und sind Ansprechpartner vor Ort.'],
] as const

export type SubletBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }

export type SubletQuestion = {
  id: string
  question: string
  blocks: SubletBlock[]
}

export const subletQuestions: SubletQuestion[] = [
  {
    id: 'wer-wohnt-in-einer-untermietwohnung',
    question: 'Wer wohnt in einer Untermietwohnung?',
    blocks: [
      {
        type: 'p',
        text: 'Zu unseren Zielgruppen gehören so ziemlich alle Menschen, welche für eine mittelfristige Aufenthaltsdauer eine Wohnung in der Schweiz suchen. Die Durchschnittliche Aufenthaltsdauer liegt bei 3-12 Monaten. Von der Schauspielerin über den Trainee bis zur Konzernchefin – unsere Gäste sind so vielfältig wie das Leben selbst. Eines haben sie jedoch alle gemeinsam; sie wollen während ihrem Aufenthalt nicht in einem Hotel leben und erhalten auf die Schnelle keine gewöhnliche Wohnung oder können keinen langfristigen Mietvertrag abschliessen. Wir suchen den passenden Untermieter sorgfältig aus. Dabei prüfen wir die Zahlungsfähigkeit sowie die Referenzen vom Arbeitgeber.',
      },
    ],
  },
  {
    id: 'darf-ich-meine-wohnung-untervermieten',
    question: 'Darf ich meine Wohnung untervermieten?',
    blocks: [
      {
        type: 'p',
        text: 'Ja, eine Untermiete ist in jedem Fall erlaubt. Die Zustimmung vom Eigentümer oder der Verwaltung kann lediglich in drei Fällen verweigert werden:',
      },
      {
        type: 'ul',
        items: [
          'Du gibst die Bedingungen der Untermiete nicht bekannt',
          'Der Untermietzins ist missbräuchlich',
          'Dem Vermieter entstehen wesentliche Nachteile',
        ],
      },
      {
        type: 'p',
        text: 'Diese ersten beiden Punkte erfüllst Du, indem Du den Untermietvertrag zur Kenntnisnahme der Verwaltung zustellst. Zudem darf der Möblierungszuschlag lediglich 20% des Bruttomietzins betragen. Nebst dem Möblierungszuschlag kannst Du auch die Nebenkosten, das Internet und TV Abo sowie alle weiteren Auslagen, die in Verbindung mit der Wohnung stehen, auf den Untermieter übertragen. Auch hier gilt: dem Vermieter dürfen keine wesentlichen Nachteile entstehen.',
      },
    ],
  },
  {
    id: 'wer-regelt-die-finanzen-bei-einer-untermiete',
    question: 'Wer regelt die Finanzen bei einer Untermiete?',
    blocks: [
      {
        type: 'p',
        text: 'Wir übernehmen das Controlling die Finanzen. Wir schicken dem Untermieter monatlich eine Rechnung. Der Untermieter bezahlt den Mietzins bis spätestens am 25. des Vormonates auf unser Bankkonto. Sobald das Geld eingetroffen ist, werden wir dir nach Abzug unseres Honorars den Mietzins weiterleiten. Sollte der Untermieter nicht zahlen übernehmen wir das Inkasso.',
      },
    ],
  },
  {
    id: 'warum-nicht-privat-untervermieten',
    question: 'Warum nicht privat untervermieten?',
    blocks: [
      {
        type: 'p',
        text: 'Es gibt viele Gründe wieso es besser ist die Wohnung über uns zu vermieten. Stell Dir vor Du liegst gerade in Hawaii unter einer Palme und der Untermieter hat sich aus Deiner Wohnung ausgeschlossen. Wir denken Du hast kein Bock Dein bevorstehender Surf zu unterbrechen, um dem die Endreinigung zwischen dem ersten und zweiten Untermieter zu organisieren. In anderen Worten; der grösste Vorteil für Dich ist, dass wir Dich vor Ort vertreten. Wir übernehmen sämtliche anfallende Aufgaben während Deiner Abwesenheit. Diese reichen von der Vermarktung, über die Wohnungsübergabe, der Koordination der Reinigung, dem 1st Level Support bei Kleinigkeiten, bis zum Accounting.',
      },
      {
        type: 'p',
        text: 'Ein weitere grosser Vorteil: Wir kennen den Markt. Seit rund 10 Jahren bewirtschaften wir über 300 möblierte Wohnungen in der ganzen Schweiz und sind mit den wichtigsten und grössten internationalen Unternehmen vernetzt. Das erhöht Deine Erfolgsaussichten auf eine Vermietung immens.',
      },
    ],
  },
  {
    id: 'wie-soll-ich-meine-wohnung-bei-einer-untermiete-hinterlassen',
    question: 'Wie soll ich meine Wohnung bei einer Untermiete hinterlassen?',
    blocks: [
      {
        type: 'p',
        text: 'Deine Wohnung soll möglichst neutral aufbereitet werden. Babyfotos von der Schwester und Hochzeitsbilder des Bruders sollte nicht mehr prominent im Eingang hängen. Der Kühlschrank und der Tiefkühler sind ausgeräumt, abgetaut und gereinigt. Deine Wohnung ist sauber und wurde im besten Fall professionell gereinigt. Falls Du einen Reinigungsservice brauchst, kannst Du gerne auf unser Team zurückgreifen. Natürlich kannst Du auch selbst reinigen, dann erwarten wir jedoch ein einwandfreies Ergebnis genauso wie Du es erwarten darfst, wenn Du zurückkommst.',
      },
      {
        type: 'p',
        text: 'Wem das jetzt alles noch etwas unklar ist: Keine Angst, wir schicken Dir ein paar Wochen vor Deiner Abreise eine Checkliste mit allen wichtigen Punkten die Du beachten solltest.',
      },
    ],
  },
  {
    id: 'wer-regelt-das-check-in-und-check-out',
    question: 'Wer regelt das Check-IN und Check-OUT?',
    blocks: [
      {
        type: 'p',
        text: 'Das übernehmen wir für Dich. Du übergibst ein paar Tage vor Deiner Abreise Deine Wohnung an uns und erklärst uns auf was wir besonders achten sollen oder wie der heimtückische Trockner funktioniert. Diese unendlich wichtigen Infos geben wir dann gefiltert und verpackt an den Untermieter weiter.',
      },
    ],
  },
  {
    id: 'ist-es-sicher-meine-wohnung-unterzuvermieten',
    question: 'Ist es sicher meine Wohnung unterzuvermieten?',
    blocks: [
      {
        type: 'p',
        text: 'Ja es ist sicher – wir sorgen dafür! Wir prüfen alle Untermieter sorgfältig und weisen sie auf ihre Sorgfaltspflicht hin. Und sollte doch mal ein Schaden entstehen so sind unsere Gäste in der Regel sehr gut versichert und der Schaden wird von ihrer Haftpflichtversicherung übernommen. Zudem verlangen wir eine Kaution, die Schäden deckt falls nötig.',
      },
      {
        type: 'p',
        text: 'Eine 100% Garantie können wir jedoch nicht geben. Menschen sind halt immer noch Menschen, was wir jedoch versprechen können, ist, dass die Untervermietung über uns sicherer ist, als wenn der Untermieter nicht betreut wird während dem Aufenthalt.',
      },
    ],
  },
  {
    id: 'wer-haftet-bei-schaden',
    question: 'Wer haftet bei Schäden?',
    blocks: [
      {
        type: 'p',
        text: 'Der Untermieter haftet bei Schäden am Mobiliar und an der Wohnung. 99 von 100 Untermieter schliessen in der ersten Woche eine Privathaftpflichtversicherung ab. Diese deckt alle verursachten Schäden. Als Sicherheit verlangen wir jeweils eine Kaution, welche ebenfalls eine gewisse Schadenssumme deckt.',
      },
    ],
  },
]

export const subletMoreQuestions: SubletQuestion[] = [
  {
    id: 'zustimmung-des-vermieters',
    question: 'Ich möchte meine Wohnung untervermieten. Muss ich die Zustimmung des Vermieters einholen?',
    blocks: [
      {
        type: 'p',
        text: 'Du musst keine Zustimmung einholen, aber Du musst den Vermieter über die Untervermietung informieren. Die Untervermietung darf auf keinen Fall missbräuchlich sein. Missbräuchlich wäre beispielsweise ein zu hoher Mietzins, mit dem Du Geld verdienst. Der Untermieter muss zudem zumutbar sein. Unzumutbar wäre beispielsweise, wenn Du in einer Nichtraucher-Wohnung lebst und Deine Wohnung als Raucher-Wohnung vermietest.',
      },
    ],
  },
  {
    id: 'untermietvertrag',
    question: 'Was ist bei einem Untermietvertrag wichtig?',
    blocks: [
      {
        type: 'p',
        text: 'Der Untermietvertrag sollte unbedingt schriftlich sein. Zudem sollten alle Mietzinskomponenten ersichtlich sein, damit es während der Mietdauer zu keinen Missverständnissen kommt. Weiterhin empfehlen wir, einen Pauschalbetrag für die Endreinigung im Vertrag zu vermerken.',
      },
    ],
  },
  {
    id: 'untermietzins',
    question: 'Wie hoch darf der Untermietzins sein?',
    blocks: [
      {
        type: 'p',
        text: 'Du darfst alle Deine Auslagen, die im Zusammenhang mit der Wohnung stehen, dem Untermieter verrechnen. Dazu gehören beispielsweise die Folgenden: Internet, TV, Stromrechnung, Nebenkosten, Nettomiete, Reinigungskosten, Hauswartgebühren (falls nicht in den Nebenkosten) sowie der Möblierungszuschlag. Letzterer darf nicht mehr als 20% Deiner Miete betragen.',
      },
    ],
  },
  {
    id: 'muendliche-vereinbarung',
    question: 'Ist eine mündliche Vereinbarung ausreichend?',
    blocks: [
      {
        type: 'p',
        text: 'Mündliche Vereinbarungen sind rechtsgültig, aber im Streitfall schwer zu beweisen. Bei uns wird in jedem Fall ein Untermietvertrag abgeschlossen.',
      },
    ],
  },
  {
    id: 'kaution',
    question: 'Darf man eine Kaution verlangen?',
    blocks: [
      {
        type: 'p',
        text: 'Ja, und das tun wir auch, es sei denn, Deine Wohnung wird direkt über ein grosses Unternehmen wie Schindler, Roche oder ABB gemietet.',
      },
    ],
  },
  {
    id: 'haftung-schaeden',
    question: 'Wer haftet bei Schäden?',
    blocks: [
      {
        type: 'p',
        text: 'Der Untermieter haftet bei Schäden am Mobiliar und an der Wohnung. 99 von 100 Untermietern schliessen in der ersten Woche eine Privathaftpflichtversicherung ab. Diese deckt alle verursachten Schäden. Als Sicherheit verlangen wir jeweils eine Kaution, die ebenfalls eine gewisse Schadenssumme deckt.',
      },
    ],
  },
  {
    id: 'muendliche-kuendigung',
    question: 'Kann der Untermieter ein Mietverhältnis mündlich kündigen?',
    blocks: [
      {
        type: 'p',
        text: 'Grundsätzlich ist das möglich, jedoch im Streitfall schwer zu beweisen. Deswegen verlangen wir für Kündigungen immer eine einfache Schriftlichkeit. Eine einfache Schriftlichkeit ist für uns mindestens eine E-Mail.',
      },
    ],
  },
  {
    id: 'kuendigungsfrist',
    question: 'Wie lange ist die Kündigungsfrist?',
    blocks: [
      {
        type: 'p',
        text: 'Das Gesetz schreibt keine Kündigungsfristen vor. Wir verlangen als Kündigungsfrist mindestens einen Monat. Falls Du aber lieber eine Kündigungsfrist von drei Monaten hast, ist dies im Untermietvertrag entsprechend zu vermerken. Unser Grundsatz: Je flexibler der Mietvertrag, desto höher die Erfolgschancen auf eine Vermietung.',
      },
    ],
  },
  {
    id: 'maximale-dauer',
    question: 'Wie lange kann ein Untermietvertrag maximal beschränkt werden?',
    blocks: [
      {
        type: 'p',
        text: 'Nach einem Bundesgerichtsurteil gibt es hier keine Grenzen. Daher ist auch eine Untervermietung für mehrere Jahre legal. Sie als Hauptmieter müssen allerdings die Absicht bekunden, in die Wohnung zurückzukehren. Dabei spielt es keine Rolle, wann und ob Sie tatsächlich wieder dort wohnen wollen. Auch hier gilt der Grundsatz: Dem Eigentümer darf durch die Untervermietung kein wesentlicher Nachteil entstehen.',
      },
    ],
  },
]
