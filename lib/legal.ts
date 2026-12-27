export const impressumCopy = {
  title: 'Impressum',
  responsibleTitle: 'Verantwortlich',
  company: 'WOW living AG',
  street: 'Burgerstrasse 35',
  city: '6003 Luzern',
  phone: '+41 41 552 33 33',
  email: 'mail@wowliving.ch',
  sections: [
    {
      title: 'Haftungsausschluss',
      headingLevel: 'h2' as const,
      paragraphs: [
        'Die WOW living AG übernimmt keinerlei Gewähr hinsichtlich der inhaltlichen Richtigkeit, Genauigkeit, Aktualität, Zuverlässigkeit und Vollständigkeit der Informationen.',
        'Haftungsansprüche gegen die WOW living AG wegen Schäden materieller oder immaterieller Art, welche aus dem Zugriff oder der Nutzung bzw. Nichtnutzung der veröffentlichten Informationen, durch Missbrauch der Verbindung oder durch technische Störungen entstanden sind, werden ausgeschlossen.',
        'Alle Angebote sind unverbindlich. Die WOW living AG behält es sich ausdrücklich vor, Teile der Seiten oder das gesamte Angebot ohne gesonderte Ankündigung zu verändern, zu ergänzen, zu löschen oder die Veröffentlichung zeitweise oder endgültig einzustellen.',
      ],
    },
    {
      title: 'Haftung für Links',
      headingLevel: 'h3' as const,
      paragraphs: [
        'Verweise und Links auf Webseiten Dritter liegen ausserhalb unseres Verantwortungsbereichs. Es wird jegliche Verantwortung für solche Webseiten abgelehnt. Der Zugriff und die Nutzung solcher Webseiten erfolgen auf eigene Gefahr des Nutzers oder der Nutzerin.',
      ],
    },
    {
      title: 'Urheberrechte',
      headingLevel: 'h3' as const,
      paragraphs: [
        'Die Urheber- und alle anderen Rechte an Inhalten, Bildern, Fotos oder anderen Dateien auf der Website gehören ausschliesslich der WOW living AG oder den speziell genannten Rechtsinhabern. Für die Reproduktion jeglicher Elemente ist die schriftliche Zustimmung der Urheberrechtsträger im Voraus einzuholen.',
      ],
    },
    {
      title: 'Datenschutz',
      headingLevel: 'h3' as const,
      paragraphs: [
        'Gestützt auf Artikel 13 der schweizerischen Bundesverfassung und die datenschutzrechtlichen Bestimmungen des Bundes (Datenschutzgesetz, DSG) hat jede Person Anspruch auf Schutz ihrer Privatsphäre sowie auf Schutz vor Missbrauch ihrer persönlichen Daten. Wir halten diese Bestimmungen ein. Persönliche Daten werden streng vertraulich behandelt und weder an Dritte verkauft noch weitergegeben.',
        'In enger Zusammenarbeit mit unseren Hosting-Providern bemühen wir uns, die Datenbanken so gut wie möglich vor fremden Zugriffen, Verlusten, Missbrauch oder vor Fälschung zu schützen.',
        'Beim Zugriff auf unsere Webseiten werden folgende Daten in Logfiles gespeichert: IP-Adresse, Datum, Uhrzeit, Browser-Anfrage und allg. übertragene Informationen zum Betriebssystem resp. Browser. Diese Nutzungsdaten bilden die Basis für statistische, anonyme Auswertungen, so dass Trends erkennbar sind, anhand derer wir unsere Angebote entsprechend verbessern können.',
      ],
    },
    {
      title: 'Datenschutzerklärung für die Nutzung von Google Analytics',
      headingLevel: 'h3' as const,
      paragraphs: [
        'Diese Website benutzt Google Analytics, einen Webanalysedienst der Google Inc. («Google»). Google Analytics verwendet sog. «Cookies», Textdateien, die auf Ihrem Computer gespeichert werden und die eine Analyse der Benutzung der Website durch Sie ermöglichen. Die durch den Cookie erzeugten Informationen über Ihre Benutzung dieser Website werden in der Regel an einen Server von Google in den USA übertragen und dort gespeichert. Im Falle der Aktivierung der IP-Anonymisierung auf dieser Webseite wird Ihre IP-Adresse von Google jedoch innerhalb von Mitgliedstaaten der Europäischen Union oder in anderen Vertragsstaaten des Abkommens über den Europäischen Wirtschaftsraum zuvor gekürzt.',
        'Nur in Ausnahmefällen wird die volle IP-Adresse an einen Server von Google in den USA übertragen und dort gekürzt. Google wird diese Informationen benutzen, um Ihre Nutzung der Website auszuwerten, um Reports über die Websiteaktivitäten für die Websitebetreiber zusammenzustellen und um weitere mit der Websitenutzung und der Internetnutzung verbundene Dienstleistungen zu erbringen. Auch wird Google diese Informationen gegebenenfalls an Dritte übertragen, sofern dies gesetzlich vorgeschrieben oder soweit Dritte diese Daten im Auftrag von Google verarbeiten. Die im Rahmen von Google Analytics von Ihrem Browser übermittelte IP-Adresse wird nicht mit anderen Daten von Google zusammengeführt.',
        'Sie können die Installation der Cookies durch eine entsprechende Einstellung Ihrer Browser Software verhindern; wir weisen Sie jedoch darauf hin, dass Sie in diesem Fall gegebenenfalls nicht sämtliche Funktionen dieser Website voll umfänglich nutzen können. Durch die Nutzung dieser Website erklären Sie sich mit der Bearbeitung der über Sie erhobenen Daten durch Google in der zuvor beschriebenen Art und Weise und zu dem zuvor benannten Zweck einverstanden.',
      ],
    },
  ],
}

export const agbCopy = {
  DE: {
    titleLead: 'Allgemeine',
    titleAccent: 'Geschäftsbedingungen',
    intro: 'Sie können unsere Nutzungsbedingungen über die untenstehenden Links herunterladen.',
    files: [
      { href: '/docs/agb-wow-de.pdf', label: '211029_AGB_WOW.pdf' },
      { href: '/docs/nutzungsbedingungen-scooter-de.pdf', label: '211029_nutzungsbedingung_scooter.pdf' },
    ],
  },
  EN: {
    titleLead: 'General',
    titleAccent: 'Terms and Conditions',
    intro: 'You can download our terms of use via the links below.',
    files: [
      { href: '/docs/agb-wow-en.pdf', label: '211029_Terms_and_Conditions_WOW.pdf' },
      { href: '/docs/nutzungsbedingungen-scooter-en.pdf', label: '211029_usage_conditions_scooter.pdf' },
    ],
  },
} as const
