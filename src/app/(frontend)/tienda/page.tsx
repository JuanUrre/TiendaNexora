import ShopExperience from '@/components/ShopExperience'
import { getProducts } from '@/lib/catalog'

export const metadata = {
  title: 'Tienda | Nexora',
  description: 'Catálogo premium de tecnología Nexora con precios en pesos colombianos.',
}

export default async function StorePage() {
  const products = await getProducts()
  return <ShopExperience products={products} />
}
