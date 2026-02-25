const http = require('http')
const url = require('url')
const predict = require('./predict')

const server = http.createServer(async (req, res) => {
  const query = url.parse(req.url, true).query

  // Verify rote
  if (req.url.startsWith('/predict')) {

    // Convert received parameters
    const age = parseFloat(query.age)
    const quantityPurchases = parseFloat(query.purchases)
    const totalValue = parseFloat(query.value)

    // Check if they are numbers
    if (isNaN(age) || isNaN(quantityPurchases) || isNaN(totalValue)) {
      res.writeHead(400)
      res.end('Invalid parameters')
      return
    }

    // Execute prediction
    const resultado = await predict(age, quantityPurchases, totalValue)

    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ resultado }))
  } else {
    res.writeHead(404)
    res.end('Route not found')
  }
})

server.listen(3000, () => {
  console.log('Server running in http://localhost:3000')
})