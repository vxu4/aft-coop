const team = {
  name: 'team',
  title: 'Team info',
  type: 'document',
  fields: [
    { name: 'seo', title: 'SEO & sharing', type: 'seo' },
    {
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
  ],
  preview: {
    prepare: () => ({ title: 'Team' }),
  },
}

export default team 
