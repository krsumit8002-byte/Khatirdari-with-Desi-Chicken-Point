export type MenuCategory = {
  id: string
  label: string
}

export type MenuProduct = {
  id: string
  name: string
  description: string
  price: number
  image: string
  categoryId: string
}

export const menuCategories: MenuCategory[] = [
  { id: 'chef', label: 'Chef Special' },
  { id: 'organic', label: 'Organic Chicken' },
  { id: 'bbq', label: 'EGG Items' },
  { id: 'curry', label: 'Roti & Combo' },
]

// Names, prices, categories, and image paths transcribed from the live menu script.
// The original source has no product description field, so descriptions remain blank.
export const menuProducts: MenuProduct[] = [
  { id: '1', name: 'Normal Chicken Curry (12 pcs)', description: '', price: 549, image: '/images/chichen.jpg', categoryId: 'chef' },
  { id: '2', name: 'Spicy Chicken (12 pcs)', description: '', price: 569, image: '/images/img3.png', categoryId: 'chef' },
  { id: '3', name: 'Handi Chicken (12 pcs)', description: '', price: 699, image: '/images/img2.png', categoryId: 'chef' },
  { id: '4', name: 'Butter Chicken (12 pcs)', description: '', price: 659, image: '/images/img4.png', categoryId: 'chef' },
  { id: '5', name: 'Normal Chicken Curry (5 pcs)', description: '', price: 249, image: '/images/chichen.jpg', categoryId: 'organic' },
  { id: '6', name: 'Handi Chicken (5 pcs)', description: '', price: 299, image: '/images/img2.png', categoryId: 'organic' },
  { id: '7', name: 'Spicy Chicken (5 pcs)', description: '', price: 259, image: '/images/img3.png', categoryId: 'organic' },
  { id: '8', name: 'Butter Chicken (5 pcs)', description: '', price: 289, image: '/images/img4.png', categoryId: 'organic' },
  { id: '9', name: 'Egg Curry (4 pcs)', description: '', price: 149, image: '/images/egg1.png', categoryId: 'bbq' },
  { id: '10', name: 'Egg Bhurji (4 pcs)', description: '', price: 99, image: '/images/egg2.png', categoryId: 'bbq' },
  { id: '11', name: 'Egg Curry (10 pcs)', description: '', price: 349, image: '/images/egg1.png', categoryId: 'bbq' },
  { id: '12', name: 'Egg Bhurji (10 pcs)', description: '', price: 199, image: '/images/egg2.png', categoryId: 'bbq' },
  { id: '13', name: 'Plain Roti (1 pcs)', description: '', price: 10, image: '/images/roti1.png', categoryId: 'curry' },
  { id: '14', name: 'Butter Roti (1 pcs)', description: '', price: 12, image: '/images/roti2.png', categoryId: 'curry' },
  { id: '15', name: 'Chicken (4 pcs) + Roti (4 pcs)', description: '', price: 229, image: '/images/combo.png', categoryId: 'curry' },
  { id: '16', name: 'Egg (4 pcs) + Roti (4 pcs)', description: '', price: 179, image: '/images/egg%20combo.png', categoryId: 'curry' },
]
