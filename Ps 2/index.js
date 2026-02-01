const express = require('express');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');
const app = express();
const port = 3000;

app.use(bodyParser.json());

const contas = {
  '12345': { saldo: 10000 },
  '67890': { saldo: 800 }
};

const transacoes = [];

app.post('/api/transferencia', (req, res) => {
  const { contaOrigem, contaDestino, valor } = req.body;

  if (!contaOrigem || !contaDestino || valor == null) {
    return res.status(400).json({ mensagem: 'Dados incompletos' });
  }

  if (!contas[contaOrigem] || !contas[contaDestino]) {
    return res.status(400).json({ mensagem: 'Conta origem ou conta destino não existem' });
  }

  if (valor <= 0) {
    return res.status(400).json({ mensagem: 'O valor da transferência deve ser maior que zero' });
  }

  if (contas[contaOrigem].saldo < valor) {
    return res.status(400).json({ mensagem: 'Saldo insuficiente na conta de origem' });
  }

  const idTransacao = uuidv4();
  const novaTransacao = {
    id: idTransacao,
    contaOrigem,
    contaDestino,
    valor,
    data: new Date().toISOString(),
    status: 'Completada'
  };

  transacoes.push(novaTransacao);
  contas[contaOrigem].saldo -= valor;
  contas[contaDestino].saldo += valor;

  return res.status(200).json({
    mensagem: 'Transferência realizada',
    idTransacao,
    novoSaldoOrigem: contas[contaOrigem].saldo,
    novoSaldoDestino: contas[contaDestino].saldo
  });
});

app.listen(port, () => {
  console.log(`API rodando em http://localhost:${port}`);
});
