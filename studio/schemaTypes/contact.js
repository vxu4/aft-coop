// contact.js
const contact = {
    name: 'contact',
    title: 'Contact',
    type: 'document',
    fields: [
        // { name: 'intro', title: 'Intro text', type: 'text', rows: 4 },
        {
            name: 'email',
            title: 'Email address',
            type: 'string',
            validation: (Rule) => Rule.email().error('Needs to be a valid email address.'),
        },
        {
            name: 'donation',
            title: 'Donation / fundraising',
            type: 'object',
            options: { collapsible: true },
            fields: [
                {
                    name: 'label',
                    title: 'Link label',
                    type: 'string',
                    description: 'The clickable text, e.g. "Support our work".',
                },
                {
                    name: 'url',
                    title: 'URL',
                    type: 'url',
                    validation: (Rule) => Rule.uri({ scheme: ['https'] }),
                },
            ],
        },
        { name: 'seo', title: 'SEO & sharing', type: 'seo' },
    ],
    preview: { prepare: () => ({ title: 'Contact' }) },
}

export default contact