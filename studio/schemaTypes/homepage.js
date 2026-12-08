const homepage = {
    name: 'homepage',
    title: 'Homepage info',
    type: 'document',
    fields: [
        { name: 'seo', title: 'SEO & sharing', type: 'seo' },
        {
            name: 'titleVid',
            title: 'Title Video',
            type: 'file',
            options: {
                accept: 'video/*',
            },
        },
        {
            name: 'titleImg',
            title: 'Title image (logo)',
            type: 'image',
            options: {
                hotspot: true, // Allows you to crop the photo inside the Studio
            },
        },
        {
            name: 'highlightedText',
            title: 'Text to be highlighted/emphasized',
            type: 'text',
        },
        {
            name: 'description',
            title: 'Description',
            type: 'text',
        },
    ],
    preview: {
        prepare: () => ({ title: 'Homepage' }),
    },
}

export default homepage 