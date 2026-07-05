export default {
  name: 'restaurant',
  title: 'Restaurant Info',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string', validation: r => r.required() },
    { name: 'tagline', title: 'Tagline', type: 'string' },
    { name: 'subtitle', title: 'Subtitle', type: 'string' },
    { name: 'phone', title: 'Phone', type: 'string' },
    { name: 'hours', title: 'Hours', type: 'string' },
    { name: 'location', title: 'Location', type: 'string' },
  ],
  preview: {
    select: { title: 'name' },
  },
}
