import express from 'express';

const host = 'localhost';
const porta = 3000;

const app = express();

app.get("/", (requisicao, resposta) => {
    resposta.send(`OK.`);
})

app.listen(porta, host, () => {
    console.log(`Servidor escutando em http://${host}:${porta}`);
})
