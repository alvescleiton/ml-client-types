// This is the first file to be created. 
// It trains a neural network to classify clients as "PREMIUM" or "COMUM" 
// based on their age, number of purchases, and total purchase value.
const tf = require('@tensorflow/tfjs-node')
const fs = require('fs')
const normalizer = require('./normalizer')

async function train() {
  const raw = fs.readFileSync('./data/clients.json')
  const clientes = JSON.parse(raw)

  // Extract only numeric data that will be used as input
  const params = normalizer.computeParams(clientes)
  const inputs = normalizer.normalizeArray(clientes, params)

  // Extract classifications (0 ou 1)
  const outputs = clientes.map(c => c.premium)

  // Convert an array JS to tensor 2D
  const xs = tf.tensor2d(inputs)

  // Convert output to tensor column (n, 1)
  const ys = tf.tensor2d(outputs, [outputs.length, 1])

  // Create sequential model (layers in order)
  const model = tf.sequential()

  // First hidden layer
  model.add(tf.layers.dense({
    inputShape: [3],    // 3 features: age, quantityPurchases, totalValue
    units: 30,          // 10 internal neurons
    activation: 'relu'  // Nonlinear function
  }))

  // Output layer (Binary classification)
  model.add(tf.layers.dense({
    units: 1,
    activation: 'sigmoid' // Convert output to probability (0 a 1)
  }))

  // Configure how the model learns
  model.compile({
    optimizer: tf.train.adam(0.01), // Algorithm that adjusts the weights
    loss: 'binaryCrossentropy',     // Error function for binary classification
    metrics: ['accuracy']           // Show accuracy in console
  })

  // Train model with data (xs = inputs, ys = classifications)
  await model.fit(xs, ys, {
    epochs: 500,  // Number of times you will see the dataset
    shuffle: true, // Mix data in each cycle
    verbose: 0,
    callbacks: {
      onEpochEnd: (epoch, logs) => {
        if ((epoch + 1) % 50 === 0) { // Each 50 epochs
          console.log(`Epoch ${epoch + 1}: loss = ${logs.loss.toFixed(4)}, accuracy = ${(logs.acc * 100).toFixed(2)}%`)
        }
      }
    }
  })

  // Salve trained model in disk
  await model.save('file://./model')

  // Salve normalization params used in training
  fs.writeFileSync('./model/norm.json', JSON.stringify(params))

  console.log('---')
  console.log('Model trained and saved successfully!')
}

train()