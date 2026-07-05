export default {
  name: 'socialLinks',
  title: 'Social Links',
  type: 'document',
  fields: [
    { name: 'facebook', title: 'Facebook URL', type: 'url' },
    { name: 'instagram', title: 'Instagram URL', type: 'url' },
    { name: 'twitter', title: 'Twitter URL', type: 'url' },
  ],
  preview: {
    prepare() {
      return { title: 'Social Links' }
    },
  },
}
