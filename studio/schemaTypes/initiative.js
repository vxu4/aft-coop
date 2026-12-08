const initiative = {
    name: 'initiative',
    title: 'Initiative info',
    type: 'document',
    fields: [
        { name: 'seo', title: 'SEO & sharing', type: 'seo' },
        {
            name: 'initiativeName',
            title: 'Initiative Name',
            type: 'string',
        },
        {
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: { source: 'initiativeName', maxLength: 96 },
            validation: (Rule) => Rule.required(),
        },
        {
            name: 'link',
            title: 'Website link for initiative',
            type: 'string',
        },
        {
            name: 'estDate',
            title: 'Date established',
            type: 'string',
        },
        {
            name: 'place',
            title: 'Place/location',
            type: 'string',
        },
        {
            //TODO: should it just be a name? 
            name: 'team',
            title: 'Team Members',
            type: 'array',
            of: [
                {
                    type: 'reference',
                    to: [{ type: 'teamMember' }],
                },
            ],
        },
        {
            name: 'description',
            title: 'Description',
            type: 'text',
        },
        {
            name: 'overlayImg',
            title: 'Overlay image (logo)',
            type: 'image',
            options: {
                hotspot: true, // Allows you to crop the photo inside the Studio
            },
        },
        {
            //TODO: should it just be a name? 
            name: 'initiativeImgs',
            title: 'Initiative Images',
            type: 'array',
            of: [
                {
                    type: 'image',
                    options: {
                        hotspot: true, // Allows you to crop the photo inside the Studio
                    },
                },
            ],
        },
        {
            name: 'subsectionType',
            title: 'Subsection (options: link, list, etc.)',
            type: 'string',
        },
        {
            name: 'subsectionName',
            title: 'Subsection name',
            type: 'string',
        },
        {
            //TODO: see if this works for all cases
            name: 'subsectionContent',
            title: 'Subsection content',
            type: 'text',
        },
    ],
    preview: {
        select: {
            title: 'initiativeName',
            place: 'place',
            estDate: 'estDate',
            media: 'overlayImg',
        },
        prepare: ({ title, place, estDate, media }) => ({
            title: title || 'Untitled initiative',
            subtitle: [estDate && `b.${estDate}`, place].filter(Boolean).join(' · '),
            media,
        }),
    },
}

export default initiative 