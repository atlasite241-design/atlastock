// Convertit les exports JSON de droguerie-pro (Prisma) vers le format
// attendu par l'import JSON de dashboard-pro (Paramètres > Importer).
const fs = require('fs')
const path = require('path')

const dir = __dirname
const read = (name) => JSON.parse(fs.readFileSync(path.join(dir, name), 'utf8')).data

const products = read('products.json')
const customers = read('customers.json')
const suppliers = read('suppliers.json')

const uid = (i) => 'imp_' + i

const dp_products = products.map((p, i) => ({
  id: uid('p' + i),
  name: p.name,
  barcode: p.barcode || '',
  category: p.category?.name || 'Divers',
  brand: p.brandName || '',
  unit: p.unit || 'Pièce',
  price: p.salePrice,
  cost: p.purchasePrice,
  stock: p.stock,
  minStock: p.minStock,
}))

const dp_clients = customers.map((c, i) => ({
  id: uid('c' + i),
  name: c.name,
  phone: c.phone || '',
  credit: c.currentCredit || 0,
  totalSpent: 0,
  points: c.loyaltyPoints || 0,
}))

const dp_suppliers = suppliers.map((s, i) => ({
  id: uid('s' + i),
  name: s.name,
  phone: s.phone || '',
  address: s.address || s.city || '',
  balance: s.currentDebt || 0,
  totalPurchased: 0,
}))

const out = {
  dp_products,
  dp_clients,
  dp_suppliers,
}

fs.writeFileSync(path.join(dir, 'droguerie-import.json'), JSON.stringify(out, null, 2))
console.log(`Converti : ${dp_products.length} produits, ${dp_clients.length} clients, ${dp_suppliers.length} fournisseurs`)
console.log('-> droguerie-import.json')
