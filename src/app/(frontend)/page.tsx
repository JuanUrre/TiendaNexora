import HomeExperience from '@/components/HomeExperience'
import { getProducts } from '@/lib/catalog'

export default async function HomePage() {
  const products = await getProducts()
  return <HomeExperience products={products} />
}
