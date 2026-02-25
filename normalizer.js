// Calculate the min and max for each feature (age, purchases, total value) to normalize the data
function computeParams(clients) {
  const ages = clients.map(c => c.age)
  const purchases = clients.map(c => c.quantityPurchases)
  const amounts = clients.map(c => c.totalValue)

  const ageMin = Math.min(...ages)
  const ageMax = Math.max(...ages)
  const purchasesMin = Math.min(...purchases)
  const purchasesMax = Math.max(...purchases)
  const amountsMin = Math.min(...amounts)
  const amountsMax = Math.max(...amounts)

  return {
    age: { min: ageMin, max: ageMax },
    purchases: { min: purchasesMin, max: purchasesMax },
    amounts: { min: amountsMin, max: amountsMax }
  }
}

// Normalize an array of clients using the computed parameters
function normalizeArray(clientes, params) {
  return clientes.map(c => [
    normalizeValue(c.age, params.age.min, params.age.max),
    normalizeValue(c.quantityPurchases, params.purchases.min, params.purchases.max),
    normalizeValue(c.totalValue, params.amounts.min, params.amounts.max)
  ])
}

// Normalize a single sample using the same parameters
function normalizeSample(age, quantityPurchases, totalValue, params) {
  return [
    normalizeValue(age, params.age.min, params.age.max),
    normalizeValue(quantityPurchases, params.purchases.min, params.purchases.max),
    normalizeValue(totalValue, params.amounts.min, params.amounts.max)
  ]
}

// Normalize a single value to the range [0, 1] based on min and max
function normalizeValue(v, min, max) {
  const range = (max - min) === 0 ? 1 : (max - min)
  return (v - min) / range
}

module.exports = {
  computeParams,
  normalizeArray,
  normalizeSample
}
