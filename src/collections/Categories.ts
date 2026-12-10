import type { CollectionConfig } from 'payload'
import { revalidateDeletedProduct, revalidateProduct } from '@/hooks/revalidateProducts'

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: {
    useAsTitle: 'name',
    group: 'Catálogo',
    defaultColumns: ['name', 'slug', 'featured'],
  },
  access: {
    read: () => true,
  },
  orderable: true,
  hooks: {
    afterChange: [revalidateProduct],
    afterDelete: [revalidateDeletedProduct],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'slug', useAsSlug: 'name' },
    { name: 'description', type: 'textarea' },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
  ],
}
