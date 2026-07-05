export default {
  name: 'siteMeta',
  title: 'Site Meta (Developer & SabrWare credit)',
  type: 'document',
  fields: [
    { name: 'developerLinkedin', title: 'Developer LinkedIn URL', type: 'url' },
    { name: 'developerInstagram', title: 'Developer Instagram URL', type: 'url' },
    { name: 'sabrwareName', title: 'SabrWare Name', type: 'string' },
    { name: 'sabrwareTagline', title: 'SabrWare Tagline', type: 'string' },
    { name: 'sabrwareWebsite', title: 'SabrWare Website URL', type: 'url' },
  ],
  preview: {
    prepare() {
      return { title: 'Site Meta' }
    },
  },
}
