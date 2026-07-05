export default {
  name: 'offer',
  title: 'Offer',
  type: 'document',
  fields: [
    { name: 'enabled', title: 'Enabled', type: 'boolean', initialValue: true },
    { name: 'popup', title: 'Show as popup on page load', type: 'boolean', initialValue: false },
    { name: 'badge', title: 'Badge Text', type: 'string', description: 'e.g. "Today\'s Special"' },
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'emoji', title: 'Emoji', type: 'string' },
    { name: 'deal', title: 'Deal Headline', type: 'string', validation: r => r.required() },
    { name: 'description', title: 'Description', type: 'text', rows: 3 },
    { name: 'buttonText', title: 'Button Text', type: 'string' },
    { name: 'order', title: 'Sort Order', type: 'number' },
  ],
  orderings: [
    { title: 'Sort Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'deal', subtitle: 'badge', enabled: 'enabled' },
    prepare({ title, subtitle, enabled }) {
      return { title, subtitle: `${enabled ? 'Enabled' : 'Disabled'} - ${subtitle || ''}` }
    },
  },
}
