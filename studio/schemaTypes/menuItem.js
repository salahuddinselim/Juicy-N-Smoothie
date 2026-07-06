export default {
  name: 'menuItem',
  title: 'Menu Item',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string', validation: r => r.required() },
    {
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'category' }],
      validation: r => r.required(),
    },
    {
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true },
      description: 'Optional. If left empty, the site falls back to a placeholder image.',
    },
    {
      name: 'price',
      title: 'Price (single size)',
      type: 'number',
      description: 'The regular price. Use this for items with one price. Leave empty if using Sizes below.',
    },
    {
      name: 'discountPrice',
      title: 'Discount Price',
      type: 'number',
      description: 'Optional. If set (and lower than Price), the site shows this price with the regular price crossed out, until Discount Ends At passes.',
    },
    {
      name: 'discountEndsAt',
      title: 'Discount Ends At',
      type: 'datetime',
      description: 'Required if Discount Price is set. After this date/time, the site automatically reverts to showing the regular price, no manual cleanup needed.',
      hidden: ({ parent }) => !parent?.discountPrice,
    },
    {
      name: 'sizes',
      title: 'Sizes (for items with multiple sizes, e.g. pizza)',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'size',
          fields: [
            { name: 'size', title: 'Size label', type: 'string', validation: r => r.required() },
            { name: 'price', title: 'Price', type: 'number', validation: r => r.required() },
            {
              name: 'discountPrice',
              title: 'Discount Price',
              type: 'number',
              description: 'Optional. Shows crossed-out regular price until Discount Ends At passes.',
            },
            {
              name: 'discountEndsAt',
              title: 'Discount Ends At',
              type: 'datetime',
              description: 'Required if Discount Price is set.',
              hidden: ({ parent }) => !parent?.discountPrice,
            },
          ],
          preview: {
            select: { title: 'size', subtitle: 'price' },
            prepare({ title, subtitle }) {
              return { title, subtitle: subtitle ? `Tk ${subtitle}` : '' }
            },
          },
        },
      ],
    },
    {
      name: 'ingredients',
      title: 'Ingredients',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Shown in the item detail view when a customer taps the photo.',
    },
    { name: 'order', title: 'Sort Order', type: 'number' },
  ],
  orderings: [
    { title: 'Sort Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'name', subtitle: 'category.name', media: 'photo' },
  },
}
