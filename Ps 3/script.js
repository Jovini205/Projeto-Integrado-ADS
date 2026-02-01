document.addEventListener('DOMContentLoaded', () => {
  const dadosExtrato = {
    saldo: 4820.90,
    transacoes: [
      { tipo: 'venda', descricao: 'Venda - Headset Gamer SoundPro', valor: 279.90 },
      { tipo: 'venda', descricao: 'Venda - Monitor 24" Full HD', valor: 899.00 },
      { tipo: 'pix', descricao: 'Pagamento fornecedor - MegaTech Imports', valor: -4800.00 },
      { tipo: 'cashback', descricao: 'Cashback campanha DigitalWeek', valor: 95.00 },
      { tipo: 'compra', descricao: 'Compra - Lote de Placas de Vídeo GTX', valor: -9700.00 },
      { tipo: 'taxa', descricao: 'Taxa de operação - PaySmart', valor: -130.00 },
      { tipo: 'venda', descricao: 'Venda - Teclado sem fio SlimType', valor: 210.00 },
      { tipo: 'pix', descricao: 'Recebido via Pix - Cliente Alexandre', valor: 420.00 },
      { tipo: 'reembolso', descricao: 'Reembolso cliente - Pedido #B5123', valor: -210.00 },
      { tipo: 'serviço', descricao: 'Assinatura TechPrime Plus (Mensal)', valor: -59.90 }
    ]
  };

  const saldoElement = document.getElementById('saldo-conta');
  const listaTransacoesElement = document.getElementById('lista-transacoes');

  // Exibir saldo formatado
  saldoElement.textContent = `Saldo: ${dadosExtrato.saldo.toLocaleString('pt-BR', { 
    style: 'currency', 
    currency: 'BRL'
  })}`;

  // Criar cada item da lista de transações
  dadosExtrato.transacoes.forEach(transacao => {
    const itemLista = document.createElement('li');
    itemLista.classList.add('transacao');

    if (Math.abs(transacao.valor) >= 5000) {
      itemLista.classList.add('destaque');
    }

    const valorFormatado = new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(transacao.valor);

    itemLista.innerHTML = `
      <div class="transacao-info">
        <span>${transacao.descricao}</span>
        <small>${transacao.tipo.toUpperCase()}</small>
      </div>
      <span class="transacao-valor ${transacao.valor < 0 ? 'negativo' : ''}">
        ${valorFormatado}
      </span>
    `;

    listaTransacoesElement.appendChild(itemLista);
  });
});
