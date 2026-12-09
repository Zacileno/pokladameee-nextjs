import { defineType, defineField } from 'sanity'

// Podstránka /akce-20 — stejná stavba jako Black Friday, ale bez horní lišty, popupu a štítků na produktových stránkách
export const akce20Schema = defineType({
  name: 'akce20',
  title: 'Podstránka: Akce 20 %',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Hero' },
    { name: 'video', title: 'Banner + text' },
    { name: 'produkty', title: 'Produkty v akci' },
    { name: 'popup', title: 'Vyskakovací formulář' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ name: 'zacatekAkce', title: 'Začátek akce (datum a čas, nepovinné)', description: 'Když je vyplněný, odpočet do té doby ukazuje „Akce začíná za“.', type: 'datetime', group: 'hero' }),
    defineField({ name: 'konecAkce', title: 'Konec akce (datum a čas, nepovinné)', description: 'Když je vyplněný, v hero běží odpočet do konce akce. Prázdné = bez odpočtu.', type: 'datetime', group: 'hero' }),
    defineField({ name: 'heroBadge', title: 'Hero — badge (nad nadpisem)', type: 'formatovanyText', group: 'hero' }),
    defineField({ name: 'heroSleva', title: 'Hero — výše slevy (zvýrazněná oranžově, např. "20 %")', type: 'formatovanyText', group: 'hero' }),
    defineField({ name: 'heroNadpisZbytek', title: 'Hero — zbytek nadpisu (za slevou)', type: 'formatovanyText', group: 'hero' }),
    defineField({ name: 'heroPodnadpis', title: 'Hero — podnadpis', type: 'formatovanyText', group: 'hero' }),
    defineField({ name: 'heroTlacitko', title: 'Hero — text hlavního tlačítka (scroll na produkty)', type: 'formatovanyText', group: 'hero' }),
    defineField({ name: 'heroTlacitkoSekundarni', title: 'Hero — text vedlejšího tlačítka (scroll na formulář)', type: 'formatovanyText', group: 'hero' }),
    defineField({ name: 'heroFotka', title: 'Hero — fotka pozadí (volitelné, jinak hlavní hero fotka webu)', type: 'image', options: { hotspot: true }, group: 'hero' }),

    defineField({ name: 'bannerObrazek', title: 'Banner — obrázek (místo videa)', type: 'image', options: { hotspot: true }, group: 'video' }),
    defineField({ name: 'videoYoutube', title: 'Video — odkaz na YouTube (když je vyplněný, zobrazí se místo obrázku)', type: 'url', group: 'video' }),
    defineField({ name: 'videoNadpis', title: 'Text vedle banneru — nadpis', type: 'formatovanyText', group: 'video' }),
    defineField({
      name: 'body',
      title: 'Odrážky s fajfkou (max. 3)',
      type: 'array',
      group: 'video',
      of: [{
        type: 'object',
        fields: [
          defineField({ name: 'titul', title: 'Tučný začátek věty', type: 'formatovanyText' }),
          defineField({ name: 'text', title: 'Zbytek věty', type: 'formatovanyText' }),
        ],
        preview: { select: { title: 'titul.0.children.0.text', subtitle: 'text.0.children.0.text' } },
      }],
      validation: r => r.max(3),
    }),
    defineField({ name: 'odstavec', title: 'Odstavec pod odrážkami', type: 'formatovanyText', group: 'video' }),
    defineField({ name: 'zvyrazenyText', title: 'Zvýrazněný řádek', type: 'formatovanyText', group: 'video' }),
    defineField({ name: 'ctaPopupText', title: 'Text tlačítka "Využít akci"', type: 'formatovanyText', group: 'video' }),
    defineField({ name: 'adamText', title: 'Text vedle tlačítka "Využít akci"', type: 'formatovanyText', group: 'video' }),

    defineField({ name: 'produktyNadpis', title: 'Nadpis sekce s produkty', type: 'formatovanyText', group: 'produkty' }),
    defineField({ name: 'slevaBadge', title: 'Text badge na kartách produktů (např. "-20 %")', type: 'formatovanyText', group: 'produkty' }),
    defineField({ name: 'zdarmaPopisek', title: 'Informační řádek pod produkty (působnost)', type: 'formatovanyText', group: 'produkty' }),

    defineField({ name: 'popupStitek', title: 'Vyskakovací formulář — malý štítek nad nadpisem', type: 'string', group: 'popup' }),
    defineField({ name: 'popupNadpis', title: 'Vyskakovací formulář — nadpis', type: 'string', group: 'popup' }),

    defineField({ name: 'seoTitle', title: 'SEO — title', type: 'string', group: 'seo' }),
    defineField({ name: 'seoDescription', title: 'SEO — description', type: 'text', rows: 2, group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Podstránka: Akce 20 %' }) },
})
