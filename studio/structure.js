export const SINGLETON_TYPES = new Set(['restaurant', 'socialLinks', 'siteMeta'])

export const structure = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Restaurant Info')
        .id('restaurant')
        .child(
          S.document().schemaType('restaurant').documentId('restaurant-singleton')
        ),
      S.listItem()
        .title('Social Links')
        .id('socialLinks')
        .child(
          S.document().schemaType('socialLinks').documentId('socialLinks-singleton')
        ),
      S.listItem()
        .title('Site Meta')
        .id('siteMeta')
        .child(
          S.document().schemaType('siteMeta').documentId('siteMeta-singleton')
        ),
      S.divider(),
      S.documentTypeListItem('category').title('Categories'),
      S.documentTypeListItem('menuItem').title('Menu Items'),
      S.documentTypeListItem('offer').title('Offers'),
    ])
