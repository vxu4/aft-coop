// structure.js
export const structure = (S) =>
    S.list()
        .title('Content')
        .items([
            S.listItem()
                .title('Homepage')
                .child(
                    S.document()
                        .schemaType('homepage')
                        .documentId('591c2816-3bdf-4c93-9a62-1e72c2697a31')
                        .title('Homepage')
                ),

            S.divider(),

            S.documentTypeListItem('initiative').title('Initiatives'),

            S.listItem()
                .title('Initiatives page')
                .child(
                    S.document()
                        .schemaType('initiativesPage')
                        .documentId('initiativesPage')
                        .title('Initiatives page')
                ),

            S.divider(),

            S.listItem()
                .title('Team')
                .child(
                    S.document()
                        .schemaType('team')
                        .documentId('bb3cf72f-e310-4f5b-8b1f-6dbe1d9f6fb8')
                        .title('Team')
                ),

            S.documentTypeListItem('teamMember').title('Team members'),

            S.divider(),

            S.listItem()
                .title('Contact')
                .child(S.document().schemaType('contact').documentId('contact').title('Contact')),

            S.listItem()
                .title('Site settings')
                .child(
                    S.document()
                        .schemaType('siteSettings')
                        .documentId('siteSettings')
                        .title('Site settings')
                ),
        ])