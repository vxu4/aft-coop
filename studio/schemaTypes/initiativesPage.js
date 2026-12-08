// initiativesPage.js
const initiativesPage = {
    name: 'initiativesPage',
    title: 'Initiatives page',
    type: 'document',
    fields: [
        // { name: 'intro', title: 'Intro text', type: 'text', rows: 4 },
        { name: 'seo', title: 'SEO & sharing', type: 'seo' },
    ],
    preview: { prepare: () => ({ title: 'Initiatives page' }) },
}

export default initiativesPage