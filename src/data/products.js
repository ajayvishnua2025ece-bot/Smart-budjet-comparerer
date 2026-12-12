// Sample catalogue (40 products). Replace with GET /products from your backend.
const CATS = {
  Smartphones: { image: '/images/categories/smartphone.jpg', plat: 'tech', items: [['Galaxy S24 FE 5G', 'Samsung', 54999], ['iPhone 15 128GB', 'Apple', 69900], ['Phone (2a) 5G', 'Nothing', 23999], ['OnePlus 12R', 'OnePlus', 39999], ['Redmi Note 13 Pro+', 'Xiaomi', 29999]] },
  Laptops: { image: '/images/categories/laptop.jpg', plat: 'tech', items: [['MacBook Air M2', 'Apple', 99900], ['Pavilion 15 Ryzen 5', 'HP', 58990], ['IdeaPad Slim 5', 'Lenovo', 62990], ['Vivobook 16', 'ASUS', 47990], ['Aspire 7 Gaming', 'Acer', 56990]] },
  Headphones: { image: '/images/categories/headphones.jpg', plat: 'tech', items: [['WH-1000XM5', 'Sony', 29990], ['AirPods Pro 2', 'Apple', 24900], ['Rockerz 450', 'boAt', 1499], ['Buds Pro 2', 'Samsung', 17999], ['QuietComfort 45', 'Bose', 26900]] },
  Smartwatches: { image: '/images/categories/smartwatch.jpg', plat: 'tech', items: [['Watch Series 9', 'Apple', 41900], ['Galaxy Watch 6', 'Samsung', 28999], ['Fire-Boltt Ninja', 'Fire-Boltt', 1799], ['Fenix Lite', 'Garmin', 34990], ['Watch GT 4', 'Huawei', 18999]] },
  Fashion: { image: '/images/categories/fashion.jpg', plat: 'fashion', items: [['Slim Fit Denim Jacket', "Levi's", 3499], ['Cotton Oxford Shirt', 'Arrow', 1799], ['Floral Midi Dress', 'Zara', 2990], ['Crew Neck T-Shirt Pack', 'H&M', 1299], ['Classic Leather Belt', 'Allen Solly', 999]] },
  Shoes: { image: '/images/categories/shoes.jpg', plat: 'fashion', items: [['Air Max 270', 'Nike', 12995], ['Ultraboost Light', 'Adidas', 15999], ['Gel-Kayano 30', 'ASICS', 11999], ['RS-X Sneakers', 'Puma', 6999], ['Classic Clog', 'Crocs', 2995]] },
  'Home Appliances': { image: '/images/categories/appliances.jpg', plat: 'home', items: [['Front Load Washer 8kg', 'LG', 34990], ['Air Fryer 4.2L', 'Philips', 7999], ['Robot Vacuum Q8', 'Roborock', 32999], ['Inverter AC 1.5T', 'Daikin', 44990], ['Mixer Grinder 750W', 'Preethi', 5499]] },
  'Gaming Accessories': { image: '/images/categories/gaming.jpg', plat: 'tech', items: [['DualSense Controller', 'Sony', 5990], ['G502 Hero Mouse', 'Logitech', 3995], ['BlackWidow V4', 'Razer', 12999], ['HyperX Cloud II', 'HyperX', 7490], ['Xbox Wireless Pad', 'Microsoft', 4990]] },
}
const PLATFORMS = {
  tech: ['Amazon', 'Flipkart', 'Croma', 'Reliance Digital'],
  fashion: ['Amazon', 'Flipkart', 'Myntra', 'Ajio'],
  home: ['Amazon', 'Flipkart', 'Croma', 'Vijay Sales'],
}
const rnd = (seed) => { const x = Math.sin(seed * 9301 + 49297) * 233280; return x - Math.floor(x) }

let id = 0
export const products = Object.entries(CATS).flatMap(([category, c]) =>
  c.items.map(([name, brand, base]) => {
    id++
    const mrp = Math.round((base * (1.12 + rnd(id) * 0.28)) / 10) * 10
    const offers = PLATFORMS[c.plat].map((platform, i) => ({
      platform,
      price: Math.round((base * (0.94 + rnd(id * 7 + i) * 0.14)) / 10) * 10,
      delivery: ['Free · 2 days', 'Free · 3 days', 'Free · Tomorrow', '₹49 · 4 days'][Math.floor(rnd(id + i * 3) * 4)],
      rating: +(3.9 + rnd(id + i) * 1).toFixed(1),
    }))
    const best = offers.reduce((a, b) => (a.price <= b.price ? a : b))
    return {
      id, name, brand, category, mrp,
      price: best.price, platform: best.platform, offers,
      discount: Math.max(5, Math.round((1 - best.price / mrp) * 100)),
      rating: +(3.8 + rnd(id * 3) * 1.1).toFixed(1),
      reviews: Math.round(300 + rnd(id * 5) * 24000),
      image: c.image,
      description: `${brand} ${name} — top-rated in ${category}. Prices tracked daily across ${PLATFORMS[c.plat].length} trusted platforms so you always buy at the lowest price.`,
    }
  })
)
export const categories = Object.keys(CATS)
export const platformsFor = (cat) => PLATFORMS[CATS[cat]?.plat || 'tech']
export { inr } from '../lib/format'
