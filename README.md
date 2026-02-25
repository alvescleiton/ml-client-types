# Classificação de Clientes com Rede Neural (TensorFlow.js + Node.js)

Esta aplicação é uma API simples em Node.js que utiliza TensorFlow.js para implementar uma rede neural do tipo MLP (Perceptron Multicamadas) com o objetivo de classificar clientes como **COMUM** ou **PREMIUM** com base em três características:

- Idade
- Quantidade de compras
- Valor total gasto

Trata-se de um exemplo de **Machine Learning supervisionado para classificação binária**, onde o modelo é treinado com dados previamente rotulados e aprende padrões que permitem prever a categoria de novos clientes.

---

## 📦 Como executar o projeto

### Instalar dependências

No diretório do projeto, execute:

```bash
npm install
```

Isso instalará o TensorFlow.js para Node, responsável pelo treinamento e execução do modelo.

---

### Preparar os dados

Os dados de treinamento ficam no arquivo:

```
data/clientes.json
```

Esse arquivo contém uma lista de clientes com as propriedades:

- `age`
- `quantityPurchases`
- `totalValue`
- `premium` (0 ou 1)

Esses dados são utilizados para treinar a rede neural.

---

### Treinar o modelo

Execute:

```bash
node train.js
```

O script irá:

- Ler o JSON de clientes
- Normalizar os dados
- Criar os tensores de entrada e saída
- Definir a arquitetura da rede neural
- Treinar o modelo
- Salvar o modelo treinado na pasta `model/`

Após essa etapa, o modelo estará pronto para uso.

---

### Iniciar o servidor

Execute:

```bash
node server.js
```

O servidor HTTP será iniciado e carregará o modelo treinado na memória.

---

### Fazer uma requisição para classificar um cliente

Envie uma requisição GET no navegador ou via curl:

```bash
http://localhost:3000/predict?age=35&purchases=20&value=3000
```

O servidor irá:

1. Receber os parâmetros
2. Normalizar os valores
3. Executar `model.predict()`
4. Retornar a classificação como **COMUM** ou **PREMIUM**

---

## Fluxo completo da aplicação

1. Criar ou ajustar os dados no JSON
2. Executar `train.js` para treinar e salvar o modelo
3. Executar `server.js` para subir a API
4. Enviar dados do cliente para o endpoint
5. Receber a categoria prevista pela rede neural

---

## Objetivo do projeto

Demonstrar um pipeline básico de Machine Learning aplicado:

- Preparação de dados
- Normalização
- Treinamento de modelo supervisionado
- Persistência do modelo
- Inferência via API

Projeto didático para aprendizado de redes neurais utilizando Node.js e TensorFlow.js.
