const tf = require('@tensorflow/tfjs-node')
const fs = require('fs')
const normalizer = require('./normalizer')

async function predict(age, quantityPurchases, totalValue) {

  // Load saved model
  const model = await tf.loadLayersModel('file://./model/model.json')

  // Load normalization parameters generated during training model
  const norm = JSON.parse(fs.readFileSync('./model/norm.json'))

  // Normalized the sample using the same paramenters as the training sample
  const sample = normalizer.normalizeSample(age, quantityPurchases, totalValue, norm)

  // Create tensor with normalized data
  const input = tf.tensor2d([sample])

  // Execute prediction
  const prediction = model.predict(input)

  // Extract numeric value from tensor
  const value = prediction.dataSync()[0]

  // Define class based on threshold 0.5
  return value > 0.5 ? 'PREMIUM' : 'COMUM'
}

module.exports = predict