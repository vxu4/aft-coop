import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemaTypes'
import { structure } from './structure'

const SINGLETONS = new Set(['homepage', 'team', 'contact', 'initiativePage', 'siteSettings'])

export default defineConfig({
  name: 'default',
  title: 'aft-coop',
  projectId: 'oioui0zw',
  dataset: 'production',

  plugins: [structureTool({ structure }), visionTool()],

  schema: { types: schemaTypes },

  document: {
    // keep singletons out of the global "create new" menu
    newDocumentOptions: (prev) =>
      prev.filter((item) => !SINGLETONS.has(item.templateId)),

    // no duplicating or deleting the one-and-only documents
    actions: (prev, { schemaType }) =>
      SINGLETONS.has(schemaType)
        ? prev.filter(({ action }) => !['unpublish', 'delete', 'duplicate'].includes(action))
        : prev,
  },
})