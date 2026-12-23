/** Test fixtures only: invented example texts, never curriculum content. */
import type { SourceAnalysisTaskInput } from '../curriculum/sourceAnalysisTaskHelpers'
import type { SaSource } from './sourceAnalysisLogic'

const source = (title: string): SaSource => ({
  author: 'TaskTrophy',
  title,
  year: 2026,
  reference: 'selbst verfasst',
  kind: 'example',
})

export const textFixture: SourceAnalysisTaskInput = {
  mode: 'text',
  question: 'Ordne die Aussagen des Flugblatts ein.',
  context: 'Ein erfundenes Flugblatt zum Üben.',
  source: source('Flugblatt'),
  categories: ['Tatsachenbehauptung', 'Wertung', 'Forderung'],
  segments: [
    { text: 'Liebe Nachbarinnen und Nachbarn!' },
    { text: 'Gestern wurde der Brotpreis um zwei Pfennig erhöht.', category: 'Tatsachenbehauptung' },
    { text: 'Das ist eine Schande für unsere Stadt.', category: 'Wertung' },
    { text: 'Senkt sofort den Preis!', category: 'Forderung' },
    { text: 'Am Markt standen heute drei Wachen.', category: 'Tatsachenbehauptung' },
    { text: 'Bis bald.' },
  ],
  solution: '2 und 5 Tatsachen, 3 Wertung, 4 Forderung',
  explanation: 'Tatsachen lassen sich prüfen, Wertungen urteilen, Forderungen verlangen etwas.',
}

export const evidenceFixture: SourceAnalysisTaskInput = {
  mode: 'evidence',
  question: 'Suche die Belege.',
  statement: 'Die Schreiberin macht sich Sorgen um die Versorgung.',
  source: source('Brief'),
  segments: [
    { text: 'Liebe Anna, der Garten blüht.' },
    { text: 'Beim Bäcker gab es heute wieder kein Brot.', evidence: true },
    { text: 'Ich weiß nicht, wie wir über den Winter kommen.', evidence: true },
    { text: 'Grüße den Onkel.' },
  ],
  second: {
    source: source('Zeitungsnotiz'),
    segments: [{ text: 'Der Rat meldet volle Speicher.' }, { text: 'Das Fest beginnt am Sonntag.' }],
  },
  solution: 'Abschnitte 2 und 3',
  explanation: 'Beide nennen fehlende Nahrung.',
}

export const imageFixture: SourceAnalysisTaskInput = {
  mode: 'image',
  question: 'Deute die markierten Stellen.',
  source: source('Übersichtsbild'),
  image: { src: '/history/beispiel.svg', alt: 'Zeichnung mit drei Figuren auf einem Platz', attribution: 'TaskTrophy, CC0', width: 800, height: 600 },
  points: [
    { x: 70, y: 70, meaning: 'Das Volk wartet ab', detail: 'Figur unten rechts' },
    { x: 20, y: 25, meaning: 'Der König verliert Macht', detail: 'Figur oben links' },
    { x: 55, y: 30, meaning: 'Das Militär droht', detail: 'Figur in der Mitte' },
  ],
  distractors: ['Die Kirche segnet das Vorhaben'],
  solution: 'links König, Mitte Militär, rechts Volk',
  explanation: 'Haltung und Ort der Figuren zeigen ihre Rolle.',
}
