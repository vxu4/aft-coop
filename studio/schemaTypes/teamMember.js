const teamMember = {
    name: 'teamMember',
    title: 'Team member info',
    type: 'document',
    fields: [
        {
            name: 'name',
            title: 'Full Name',
            type: 'string',
        },
        {
            name: 'role',
            title: 'Role (e.g. Founding Guide)',
            type: 'string',
        },
        {
            name: 'pronouns',
            title: 'Pronouns (e.g. they/them, she/her, she/they)',
            type: 'string',
        },
        {
            name: 'joinDate',
            title: 'Date joined (e.g. aft since 2013)',
            type: 'string',
        },
        {
            name: 'bio',
            title: 'Bio paragraphs',
            type: 'text',
        },
        {
            name: 'portrait',
            title: 'Portrait',
            type: 'image',
            options: {
                hotspot: true, // Allows you to crop the photo inside the Studio
            },
        },
    ],
    preview: {
        select: { title: 'name', subtitle: 'role', media: 'portrait' },
    },
}

export default teamMember 