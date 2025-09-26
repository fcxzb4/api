// Em JavaScript (e, por extensão, no Node.js), a maneira mais comum e moderna de fazer uma requisição GET para buscar dados de uma API é usando a função nativa fetch().

// Vou te mostrar como fazer isso e como lidar com a resposta.

// Como Fazer um GET em JavaScript (Usando fetch)
// A função fetch() retorna uma Promise, o que a torna ideal para trabalhar com código assíncrono. Vamos usar a sintaxe async/await para que o código fique mais limpo e sequencial.

// 1. O Código Básico
// Este exemplo usa uma API de exemplo pública (JSONPlaceholder) para buscar informações de um usuário.

// JavaScript

// // 1. Defina a função como 'async' (assíncrona) para usar o 'await'
// async function buscarDadosDeUsuario() {
//     const url = 'https://jsonplaceholder.typicode.com/users/1'; // URL do endpoint GET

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

// // Chama a função para executá-la
// buscarDadosDeUsuario();
// 🧐 Detalhamento do Código
// Aqui estão os pontos chave do código acima:

// 1. async e await
// async function: Declara a função como assíncrona, permitindo o uso da palavra-chave await dentro dela.

// await fetch(url): É o coração da requisição. Ele pausa a função até que o servidor retorne uma resposta (seja ela de sucesso ou de erro).

// 2. Tratamento da Resposta
// response: O objeto retornado contém informações sobre a resposta HTTP (status, cabeçalhos, etc.).

// if (!response.ok): Verifica se o status HTTP está na faixa de sucesso (200-299). Se o servidor retornou um erro (ex: 404 Not Found), o fetch ainda "completa" (resolve), mas o response.ok será false. É crucial verificar isso.

// await response.json(): A resposta do fetch não é o JSON diretamente. Este método lê o corpo da resposta e o converte em um objeto JavaScript (JSON). Use .text() se o que você espera é uma string de texto simples.

// 3. Tratamento de Erros
// try...catch: Envolve todo o código assíncrono. Isso garante que, se houver qualquer problema (falha de rede, timeout, URL inacessível, ou se você lançar um erro com throw new Error), o programa não trave e o bloco catch lide com o problema de forma elegante.

// 🚀 Onde esse código pode ser executado?
// No Navegador: Se você estiver fazendo um aplicativo frontend (usando React, Vue, ou JS puro em um arquivo HTML).

// No Node.js: Se você estiver fazendo um aplicativo backend ou um script no Node.js.

// Com este código, você já tem uma base sólida para começar a fazer requisições GET em qualquer projeto JavaScript!


// Como Fazer uma Requisição POST em JavaScript (Usando fetch)
// Para fazer um POST, precisamos de três coisas essenciais:

// A URL (o endpoint para onde enviar os dados).

// Um objeto de configuração no fetch() que especifica o método (POST).

// O corpo dos dados (body) que queremos enviar, geralmente em formato JSON.

// O Código para o POST
// Este exemplo envia um novo "post" de blog para o mesmo serviço de teste (JSONPlaceholder):

// JavaScript

// async function criarNovoPost() {
//     const url = 'https://jsonplaceholder.typicode.com/posts'; // Endpoint para criar posts

//     // 1. Defina os dados que você quer enviar (o corpo da requisição)
//     const dadosParaEnviar = {
//         title: 'Meu Primeiro Post com Fetch POST',
//         body: 'Este é o conteúdo do post que estou enviando.',
//         userId: 1, // Geralmente, o ID do usuário logado
//     };

//     try {
//         // 2. Chama o fetch com a URL e um objeto de configuração
//         const response = await fetch(url, {
//             // Define o método como POST
//             method: 'POST',

//             // Define o tipo de conteúdo que está sendo enviado. 
//             // Crucial para APIs que esperam JSON!
//             headers: {
//                 'Content-Type': 'application/json',
//             },

//             // Converte o objeto JavaScript em uma string JSON para o corpo da requisição
//             body: JSON.stringify(dadosParaEnviar),
//         });

//         // 3. Verifica se a requisição foi bem-sucedida (Status 201 Created é comum no POST)
//         if (!response.ok) {
//             throw new Error(`Erro ao criar post! Status: ${response.status}`);
//         }

//         // 4. Converte a resposta do servidor para JSON
//         // A resposta geralmente inclui os dados que você enviou + o ID que o servidor gerou.
//         const postCriado = await response.json();

//         // 5. Exibe a resposta
//         console.log('Post criado com sucesso!');
//         console.log('Resposta do Servidor (incluindo o novo ID):', postCriado);
//         console.log(`O novo ID do post é: ${postCriado.id}`); // Ex: 101

//     } catch (error) {
//         console.error('Ocorreu um erro na requisição POST:', error.message);
//     }
// }

// // Chama a função para executar a requisição POST
// criarNovoPost();
// 🧐 Pontos Chave da Requisição POST
// method: 'POST':

// Esta é a chave que diferencia o POST de um GET. Por padrão, o fetch() faz GETs, então precisamos especificar que queremos enviar dados.

// headers: { 'Content-Type': 'application/json' }:

// O header Content-Type informa ao servidor como interpretar os dados que estão no body. Quase todas as APIs modernas esperam dados em JSON, então este header é essencial.

// body: JSON.stringify(dadosParaEnviar):

// O body deve ser uma string.

// O método JSON.stringify() é usado para converter nosso objeto JavaScript (dadosParaEnviar) em uma string JSON válida que o servidor possa ler.

// O Que Esperar na Resposta?
// Ao contrário do GET (que retorna o recurso), a resposta do POST:

// Geralmente tem um Status HTTP 201 (Created), indicando que o recurso foi criado com sucesso.

// Inclui os dados que você enviou, mas com informações adicionais geradas pelo servidor, como o ID único do novo recurso (postCriado.id no nosso exemplo).

// Com essa estrutura, você pode começar a enviar dados para qualquer API que aceite requisições POST!




// Como Fazer uma Requisição PUT em JavaScript (Usando fetch)
// Vamos usar a mesma API de teste (JSONPlaceholder) para atualizar um post de blog existente (por exemplo, o post de ID 1).

// O Código para o PUT
// JavaScript

// async function atualizarPostCompleto() {
//     // 1. Defina o ID do recurso a ser atualizado na URL
//     const postIdParaAtualizar = 1; 
//     const url = `https://jsonplaceholder.typicode.com/posts/${postIdParaAtualizar}`; 

//     // 2. Defina os NOVOS dados que substituirão COMPLETAMENTE os dados existentes
//     const novosDados = {
//         // Se você usar PUT, você deve enviar TODOS os campos,
//         // senão os campos que faltarem serão apagados ou definidos como nulos no servidor.
//         id: postIdParaAtualizar, // É uma boa prática incluir o ID no body também
//         title: 'Título TOTALMENTE NOVO e ATUALIZADO',
//         body: 'Este é o novo corpo do post após a operação PUT.',
//         userId: 1, 
//         // Note que se houvesse um campo 'dataCriacao' e ele não estivesse aqui, ele seria perdido!
//     };

//     try {
//         // 3. Chama o fetch com a URL e o objeto de configuração, quase idêntico ao POST
//         const response = await fetch(url, {
//             // Define o método como PUT
//             method: 'PUT',

//             // Define o Content-Type como JSON
//             headers: {
//                 'Content-Type': 'application/json',
//             },

//             // Converte o objeto de dados em uma string JSON
//             body: JSON.stringify(novosDados),
//         });

//         // 4. Verifica o status da resposta (200 OK ou 204 No Content são comuns no PUT)
//         if (!response.ok) {
//             throw new Error(`Erro ao atualizar post (PUT)! Status: ${response.status}`);
//         }

//         // 5. Converte a resposta do servidor para JSON (a maioria das APIs retorna o objeto atualizado)
//         const postAtualizado = await response.json();

//         // 6. Exibe a resposta
//         console.log(`Post de ID ${postIdParaAtualizar} atualizado com sucesso!`);
//         console.log('Resposta do Servidor:', postAtualizado);

//     } catch (error) {
//         console.error('Ocorreu um erro na requisição PUT:', error.message);
//     }
// }

// // Chama a função para executar a requisição PUT
// atualizarPostCompleto();
// ⚠️ PUT vs. PATCH (Importante!)
// É fundamental entender a diferença entre PUT e PATCH:

// Método	Objetivo	Dados Enviados	Uso Comum
// PUT	Substituir o recurso inteiro.	O objeto inteiro, mesmo que apenas um campo mude.	Atualizações que exigem que todos os campos sejam verificados ou alterados.
// PATCH	Aplicar modificações parciais.	Apenas os campos que serão alterados.	Atualizar apenas o nome de um usuário ou o status de um pedido.

// Exportar para as Planilhas
// Se você quisesse atualizar apenas o título e deixar o restante do objeto intacto, o método PATCH seria o mais apropriado (se a API o suportar), com o código sendo quase idêntico, mudando apenas o valor de method para 'PATCH'.

// Como o PUT exige que você envie todos os dados, você geralmente precisa primeiro fazer um GET para buscar os dados atuais, modificar o campo desejado, e depois enviar o objeto completo com o PUT.



// Como Fazer uma Requisição DELETE em JavaScript (Usando fetch)
// Usaremos novamente a API de teste (JSONPlaceholder) para deletar um post de blog (por exemplo, o post de ID 1).

// O Código para o DELETE
// JavaScript

// async function deletarPost() {
//     // 1. Defina o ID do recurso a ser deletado diretamente na URL
//     const postIdParaDeletar = 1; 
//     const url = `https://jsonplaceholder.typicode.com/posts/${postIdParaDeletar}`; 

//     try {
//         // 2. Chama o fetch com a URL e um objeto de configuração MÍNIMO
//         const response = await fetch(url, {
//             // Define o método como DELETE
//             method: 'DELETE',
//             // Headers e Body geralmente NÃO são necessários, mas poderiam ser adicionados
//             // se a API exigisse, por exemplo, um token de autorização.
//         });

//         // 3. Verifica o status da resposta.
//         // O DELETE geralmente retorna:
//         // - 200 (OK) se a operação foi bem-sucedida e a resposta tem algum conteúdo.
//         // - 204 (No Content) se a operação foi bem-sucedida e não há conteúdo para retornar.
//         if (response.ok || response.status === 204) {
//              console.log(`Post de ID ${postIdParaDeletar} foi deletado com sucesso.`);
//         } else {
//             // Lida com erros (ex: 404 Not Found, se o recurso já foi deletado ou nunca existiu)
//             throw new Error(`Erro ao deletar post! Status: ${response.status}`);
//         }

//         // Nota: Muitas APIs retornam uma resposta vazia (sem JSON) após um DELETE bem-sucedido.
//         // Se houver um corpo na resposta (como um objeto de confirmação), você pode usar response.json() aqui:
//         // const resultado = await response.json();
//         // console.log('Confirmação do Servidor:', resultado);

//     } catch (error) {
//         console.error('Ocorreu um erro na requisição DELETE:', error.message);
//     }
// }

// // Chama a função para executar a requisição DELETE
// deletarPost();
// 🧐 Pontos Chave da Requisição DELETE
// method: 'DELETE':

// A única configuração obrigatória no objeto de opções do fetch().

// URL com o ID:

// O servidor precisa saber qual item remover. Isso é feito incluindo o identificador (/1 no exemplo) no caminho da URL.

// Corpo Vazio:

// Na maioria das vezes, o DELETE não envia um body nem requer o header Content-Type, pois não está enviando novos dados, apenas instruindo o servidor a remover algo.

// Resposta do Servidor:

// Este é o método mais provável de retornar o status 204 No Content. Isso significa "Deu certo, mas não tenho nada para te mostrar na resposta."

// Se você não receber uma resposta 200 ou 204, e sim um 404 Not Found, pode significar que o recurso que você tentou deletar já havia sido removido ou o ID estava incorreto.

// Com o GET, POST, PUT, e DELETE, você agora domina as quatro operações fundamentais (conhecidas como CRUD - Create, Read, Update, Delete) para interagir com qualquer API RESTful!