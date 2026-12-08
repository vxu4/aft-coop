// objects/seo.js
const seo = {
    name: 'seo',
    title: 'SEO & sharing',
    type: 'object',
    options: { collapsible: true, collapsed: true },
    fields: [
        {
            name: 'title',
            title: 'Page title',
            type: 'string',
            description:
                'Shows in the browser tab and as the headline in Google. Aim for under 60 characters. Leave empty to use the page name.',
            validation: (Rule) =>
                Rule.max(60).warning('Titles over 60 characters get cut off in search results.'),
        },
        {
            name: 'description',
            title: 'Meta description',
            type: 'text',
            rows: 3,
            description:
                'The summary under the link in Google and in shared link previews. Aim for 150 to 155 characters.',
            validation: (Rule) =>
                Rule.max(160).warning('Descriptions over 160 characters get cut off.'),
        },
        {
            name: 'image',
            title: 'Share image',
            type: 'image',
            options: { hotspot: true },
            description:
                'Shown when the page is shared in messages or on social. 1200x630 pixels works best.',
        },
    ],
}

export default seo