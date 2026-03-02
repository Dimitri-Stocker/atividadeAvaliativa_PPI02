import express from 'express';

const host = 'localhost';
const porta = 3000;

const app = express();

//Processa parâmetros da URL
app.use(express.urlencoded({extended:true}));

//Vetor para armazenar os produtos
var listaProdutos = [];

//Página Inicial, fornece o formulário HTML
app.get("/", (requisicao, resposta) => {
    resposta.send(`
         <!doctype html>
        <html lang="pt-br">
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>Formulário de cadastro de produtos</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
        </head>
        <body>
            <div class="bg-success bg-gradient mh-100 mw-100 d-flex  align-items-center" style="height:100vh" width="100vw"> 
                <div class="container bg-primary rounded h-75 w-50 shadow p-3  bg-white" style="height: 100px width:200px">
                    <h3 class="display-3 fw-normal text-center">Cadastro de Produtos </h3>
                    <form method="POST" action="/">
                        <div class="mb-2 mt-2">
                            <label for="codigo" class="form-label">Código do produto: </label>
                            <input type="text" class="form-control" id="codigo" name="codigo" required>
                        </div>

                        <div class="mb-2 mt-2">
                            <label for="nome" class="form-label">Nome do produto: </label>
                            <input type="text" class="form-control" id="nome" name="nome">
                        </div>

                        <div class="row">
                            <div class="col">
                                <label for="quantidade" class="form-label">Quantidade: </label>
                                <input type="number" class="form-control" id="quantidade" name="quantidade" min="1" max="99" value="1">
                            </div>
                            <div class="col">
                                <label for="preco" class="form-label">Preço unitário: </label>
                                <input type="text" class="form-control" id="preco" name="preco">
                            </div>
                        </div>

                        <div class="mt-2">
                            <label for="categoria" class="form-label">Categoria: </label>
                            <select class="form-select mb-2" aria-label="seleção de categoria do produto" id="categoria" name="categoria">
                                <option selected>Selecione a categoria do produto</option>
                                <option value="Alimentação">Alimentação</option>
                                <option value="Bebidas">Bebidas</option>
                                <option value="Saúde">Saúde</option>
                                <option value="Eletrodomésticos">Eletrodomésticos</option>
                            </select>
                        </div>
                        
                        <button type="submit" class="btn btn-success mt-3 fw-bold w-100 p-2">Cadastrar Produto</button>
                    </form>
                </div> 
            </div>
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
        </body>
    </html>  
    `);
})


//recebe os dados do formulário
app.post("/", (requisicao, resposta) => {
    const codigo = requisicao.body.codigo;
    const nome = requisicao.body.nome;
    const quantidade = requisicao.body.quantidade;
    const preco = requisicao.body.preco;
    const categoria = requisicao.body.categoria;

    listaProdutos.push(
        {
            "codigo": codigo,
            "nome": nome,
            "quantidade": quantidade,
            "preco": preco,
            "categoria": categoria
        }
    );

    resposta.redirect("/listaProdutos");
});

//página para exibir os dados recebidos pelo formulário
app.get("/listaProdutos", (requisicao, resposta) => {
     resposta.write(`
        <!doctype html>
        <html lang="pt-br">
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>Produtos cadastrados</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
        </head>
        <body>
            <div class="bg-success bg-gradient mh-100 mw-100 d-flex  align-items-center" style="height:100vh" width="100vw"> 
                <div class="container bg-primary rounded h-75 w-50 shadow p-3  bg-white overflow-auto" style="max-height: 400px width:200px">  
                    <h5 class="display-5 fw-normal text-center">Lista de Produtos </h5>
                    <table class="table table-striped table-hover table-bordered">
                        <thead>
                            <tr>
                                <th scope="col">Código</th>
                                <th scope="col">Nome</th>
                                <th scope="col">Quantidade</th>
                                <th scope="col">Preço</th>
                                <th scope="col">Categoria</th>
                            </tr>
                        </thead>
                        <tbody>
    `);

    for (let i = 0; i < listaProdutos.length; i++) {
        const produto = listaProdutos[i];

        resposta.write(`
            <tr>
                <td>${produto.codigo} </td>
                <td>${produto.nome} </td>
                <td>${produto.quantidade} </td>
                <td>R$${produto.preco} </td>
                <td>${produto.categoria} </td>
            </tr>
        `);
    }

     resposta.write(`
                        </tbody>
                    </table>
                <a href="/" class="btn btn-success fw-bold w-100 p-2"> Continuar cadastrando</a>
                </div>
            </div>
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
        </body>
         </html>    
    `)
    resposta.end();
});

//Servidor escutando
app.listen(porta, host, () => {
    console.log(`Servidor escutando em http://${host}:${porta}`);
})
