import { defineType, defineField } from 'sanity'
import { videaSekcePole, videaSkupina } from './objects/videaSekce'

// Texty stránky /pro-koho-pokladame — prázdné pole = na webu zůstane výchozí text.
const text = (name: string, title: string, group: string) =>
  defineField({ name, title, type: 'formatovanyText', group })

const skupina = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'object',
    group: 'skupiny',
    options: { collapsible: true, collapsed: false },
    fields: [
      defineField({ name: 'nazev', title: 'Název (na dlaždici i v nadpisu bloku)', type: 'formatovanyText' }),
      defineField({ name: 'claim', title: 'Krátký claim (na dlaždici i nad nadpisem bloku)', type: 'formatovanyText' }),
      defineField({ name: 'popis', title: 'Popis', type: 'formatovanyText' }),
      defineField({
        name: 'body',
        title: 'Odrážky',
        type: 'array',
        of: [{
          type: 'object',
          fields: [defineField({ name: 'text', title: 'Text', type: 'formatovanyText' })],
          preview: { select: { title: 'text.0.children.0.text' } },
        }],
      }),
      defineField({ name: 'cta', title: 'Text tlačítka', type: 'formatovanyText' }),
    ],
  })

export const coPokladameStrankaSchema = defineType({
  name: 'coPokladameStranka',
  title: 'Pro koho pokládámeee',
  type: 'document',
  groups: [
    { name: 'uvod', title: 'Úvod', default: true },
    { name: 'skupiny', title: 'Skupiny zákazníků' },
    videaSkupina,
  ],
  fields: [
    text('nadpis', 'Nadpis stránky', 'uvod'),
    text('uvodText', 'Úvodní text', 'uvod'),
    skupina('byty', 'Byty'),
    skupina('domy', 'Rodinné domy'),
    skupina('firmy', 'Firmy a kanceláře'),
    skupina('druzstva', 'Bytová družstva a SVJ'),
    text('odkazRealizace', 'Text odkazu na realizace (u všech skupin)', 'skupiny'),
    videaSekcePole,
  ],
  preview: { prepare: () => ({ title: 'Pro koho pokládámeee' }) },
})
