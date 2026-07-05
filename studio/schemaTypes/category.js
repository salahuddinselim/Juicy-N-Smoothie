export default {
  name: 'category',
  title: 'Category',
  type: 'document',
  fields: [
    {
      name: 'categoryId',
      title: 'Category ID',
      type: 'string',
      description: 'Stable identifier used by the site, e.g. "pizza". Lowercase, no spaces.',
      validation: r => r.required().regex(/^[a-z0-9-]+$/, { name: 'lowercase-hyphenated' }),
    },
    { name: 'name', title: 'Display Name', type: 'string', validation: r => r.required() },
    { name: 'icon', title: 'Icon (emoji)', type: 'string', validation: r => r.required() },
    { name: 'order', title: 'Sort Order', type: 'number', validation: r => r.required() },
  ],
  orderings: [
    { title: 'Sort Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'name', subtitle: 'categoryId', media: 'icon' },
    prepare({ title, subtitle }) {
      return { title, subtitle }
    },
  },
}
