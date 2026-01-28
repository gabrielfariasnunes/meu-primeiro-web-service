
const express = require('express'); // Importa o Express
const { get } = require('node:http');
const app = express();
const PORT = 3000; // Define a porta onde o servidor vai rodar

function getCurrentDateTime() {
  return new Date().toLocaleString();
}

// Rota principal (o "endereço" do serviço)
app.get('/', (req, res) => {
  res.send('Olá esse eo desafio do Github da Softex, repositorio publicado.');
});

// Rota de Status
app.get('/status', (req, res) => {
  
  res.json({
    mensagem: "O Web Service está funcionando!",
    horario_servidor: getCurrentDateTime(),
    status: "OK"
  });
});


app.get('/saudacao', (req, res) => {
  const dataAtual = new Date().toLocaleString();
  res.json({
    mensagem: "Olá, eu sou um desenvolvedor backend!",
    horario_servidor: getCurrentDateTime(),
    status: "OK"
  });
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

