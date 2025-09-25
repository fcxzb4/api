// 1. Importa o Express
const express = require('express');

// 2. Cria a aplicação Express
const app = express();

// 3. Define a porta que o servidor irá rodar
const PORT = 3000;

// 4. Define uma rota principal (ROOT) usando o método GET
// O primeiro argumento é o caminho ('/')
// O segundo argumento é a função de callback que será executada quando a rota for acessada.
// (req é o objeto de requisição, res é o objeto de resposta)
app.get('/', (req, res) => {
  // Envia a string "Olá Mundo!" como resposta
  res.send('Olá Mundo!');
});

// 5. Inicia o servidor e o faz escutar na porta definida
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});