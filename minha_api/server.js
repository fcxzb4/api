// // 1. Importa o Express
// const express = require('express');

// // 2. Cria a aplicação Express
// const app = express();

// // 3. Define a porta que o servidor irá rodar
// const PORT = 3000;

// // 4. Define uma rota principal (ROOT) usando o método GET
// // O primeiro argumento é o caminho ('/')
// // O segundo argumento é a função de callback que será executada quando a rota for acessada.
// // (req é o objeto de requisição, res é o objeto de resposta)
// app.get('/', (req, res) => {
//   // Envia a string "Olá Mundo!" como resposta
//   res.send('Olá Mundo!');
// });

// // 5. Inicia o servidor e o faz escutar na porta definida
// app.listen(PORT, () => {
//   console.log(`Servidor rodando em http://localhost:${PORT}`);
// });






// // 1. Defina a função como 'async' (assíncrona) para usar o 'await'
// async function buscarDadosDeUsuario() {
//     const url = 'http://172.17.16.23:3000/cards'; // URL do endpoint GET

//     try {
//         // 2. Faz a requisição GET
//         // O 'await' pausa a execução até que a requisição seja concluída e a 'response' seja recebida.
//         const response = await fetch(url);

//         // 3. Verifica se a requisição foi bem-sucedida (Status HTTP 200-299)
//         if (!response.ok) {
//             // Se o status for 404, 500, etc., lança um erro
//             throw new Error(`Erro de rede! Status: ${response.status}`);
//         }

//         // 4. Converte a resposta (response) para o formato JSON
//         // Este passo também é assíncrono e precisa de 'await'.
//         const dados = await response.json();

//         // 5. Usa os dados recebidos
//         console.log('Dados do Usuário recebidos:', dados);
//         console.log(`Nome: ${dados.name}`);
//         console.log(`Email: ${dados.email}`);

//         return dados; // Retorna os dados, se necessário

//     } catch (error) {
//         // 6. Lida com quaisquer erros que possam ter ocorrido (ex: falha de rede, URL errada, erro no if)
//         console.error('Ocorreu um erro ao buscar os dados:', error.message);
//     }
// }




async function criarNovoPost() {
    const url = 'http://172.17.16.23:3000'; // Endpoint para criar posts

    // 1. Defina os dados que você quer enviar (o corpo da requisição)
    const dadosParaEnviar = {
        title: 'Meu Primeiro Post com Fetch POST',
        body: 'Este é o conteúdo do post que estou enviando.',
        userId: 1, // Geralmente, o ID do usuário logado
    };

    try {
        // 2. Chama o fetch com a URL e um objeto de configuração
        const response = await fetch(url, {
            // Define o método como POST
            method: 'POST',

            // Define o tipo de conteúdo que está sendo enviado. 
            // Crucial para APIs que esperam JSON!
            headers: {
                'Content-Type': 'application/json',
            },

            // Converte o objeto JavaScript em uma string JSON para o corpo da requisição
            body: JSON.stringify(dadosParaEnviar),
        });

        // 3. Verifica se a requisição foi bem-sucedida (Status 201 Created é comum no POST)
        if (!response.ok) {
            throw new Error(`Erro ao criar post! Status: ${response.status}`);
        }

        // 4. Converte a resposta do servidor para JSON
        // A resposta geralmente inclui os dados que você enviou + o ID que o servidor gerou.
        const postCriado = await response.json();

        // 5. Exibe a resposta
        console.log('Post criado com sucesso!');
        console.log('Resposta do Servidor (incluindo o novo ID):', postCriado);
        console.log(`O novo ID do post é: ${postCriado.id}`); // Ex: 101

    } catch (error) {
        console.error('Ocorreu um erro na requisição POST:', error.message);
    }
}


