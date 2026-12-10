import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { akceSchema } from './sanity/schemas/akce'
import { inspiraceSchema } from './sanity/schemas/inspirace'
import { inspiraceStrankaSchema } from './sanity/schemas/inspiraceStranka'
import { referenceSchema } from './sanity/schemas/reference'
import { projektSchema } from './sanity/schemas/projekt'
import { heroSekceSchema } from './sanity/schemas/heroSekce'
import { heroIkonkySchema } from './sanity/schemas/heroIkonky'
import { sluzbySekceSchema } from './sanity/schemas/sluzbySekce'
import { jakToFungujeSchema } from './sanity/schemas/jakToFunguje'
import { procNasVybratSchema } from './sanity/schemas/procNasVybrat'
import { rodinaZnacekSchema } from './sanity/schemas/rodinaZnacek'
import { obecneNastaveniSchema } from './sanity/schemas/obecneNastaveni'
import { kontaktSekceSchema } from './sanity/schemas/kontaktSekce'
import { mapaSekceSchema } from './sanity/schemas/mapaSekce'
import { lokalityStrankaSchema } from './sanity/schemas/lokalityStranka'
import { lokalitaKrajSchema, lokalitaMestoSchema } from './sanity/schemas/lokality'
import { vinylovaPodlahaSchema } from './sanity/schemas/vinylovaPodlaha'
import { pvcPodlahaSchema } from './sanity/schemas/pvcPodlaha'
import { kobercovaPodlahaSchema } from './sanity/schemas/kobercovaPodlaha'
import { drevenaPodlahaSchema } from './sanity/schemas/drevenaPodlaha'
import { blogPostSchema } from './sanity/schemas/blogPost'
import { karierniPoziceSchema } from './sanity/schemas/karierniPozice'
import { blackFridaySchema } from './sanity/schemas/blackFriday'
import { akce20Schema } from './sanity/schemas/akce20'
import { sluzbyStrankaSchema } from './sanity/schemas/sluzbyStranka'
import { blogStrankaSchema } from './sanity/schemas/blogStranka'
import { karieraStrankaSchema } from './sanity/schemas/karieraStranka'
import { coPokladameStrankaSchema } from './sanity/schemas/coPokladameStranka'
import { faqStrankaSchema } from './sanity/schemas/faqStranka'
import { prubehRealizaceStrankaSchema } from './sanity/schemas/prubehRealizaceStranka'
import { formatovaneOdstavceSchema, formatovanyTextSchema } from './sanity/schemas/objects/formatovanyText'
import { kratkeVideoSchema, videaSekceSchema } from './sanity/schemas/objects/videaSekce'
import { uvodVideaSchema } from './sanity/schemas/uvodVidea'

export default defineConfig({
  name: 'pokladameee',
  title: 'pokládámeee.cz — Admin',
  basePath: '/studio',
  projectId: '8cvsenqb',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  plugins: [
    structureTool({
      // Pozice se od 2026-12-08 spravují jen na rostemeee.cz, proto jsou tady skryté
      structure: (S) =>
        S.list()
          .title('Content')
          .items(S.documentTypeListItems().filter((item) => item.getId() !== 'karierniPozice')),
    }),
    visionTool(),
  ],
  document: {
    newDocumentOptions: (prev) => prev.filter((item) => item.templateId !== 'karierniPozice'),
  },
  schema: { types: [akceSchema, blackFridaySchema, akce20Schema, inspiraceSchema, inspiraceStrankaSchema, referenceSchema, projektSchema, heroSekceSchema, heroIkonkySchema, sluzbySekceSchema, jakToFungujeSchema, procNasVybratSchema, rodinaZnacekSchema, obecneNastaveniSchema, kontaktSekceSchema, mapaSekceSchema, vinylovaPodlahaSchema, pvcPodlahaSchema, kobercovaPodlahaSchema, drevenaPodlahaSchema, karieraStrankaSchema, karierniPoziceSchema, blogStrankaSchema, blogPostSchema, sluzbyStrankaSchema, coPokladameStrankaSchema, faqStrankaSchema, prubehRealizaceStrankaSchema, lokalityStrankaSchema, lokalitaKrajSchema, lokalitaMestoSchema, formatovanyTextSchema, formatovaneOdstavceSchema, kratkeVideoSchema, videaSekceSchema, uvodVideaSchema] },
})
