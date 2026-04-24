const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let pessoas = [];

app.post('/desaparecidos', (req, res) => {
    const { nome, idade, descricao } = req.body;

    const novaPessoa = {
        id: pessoas.length + 1,
        nome,
        idade,
        descricao
    };

    pessoas.push(novaPessoa);
    res.json(novaPessoa);
});

app.get('/desaparecidos', (req, res) => {
    res.json(pessoas);
});

app.get('/desaparecidos/busca/:nome', (req, res) => {
    const nomeBusca = req.params.nome.toLowerCase();

    const resultado = pessoas.filter(p =>
        p.nome.toLowerCase().includes(nomeBusca)
    );

    res.json(resultado);
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});