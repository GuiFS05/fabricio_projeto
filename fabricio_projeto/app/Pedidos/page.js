'use client';

import { useState, useEffect } from 'react';
import './style.css';

export default function PedidosPage() {
  const [pedidos, setPedidos] = useState([]);

  const [fornecedor, setFornecedor] = useState('');
  const [produto, setProduto] = useState('');
  const [quantidade, setQuantidade] = useState(1);
  const [valorUnitario, setValorUnitario] = useState('');
  const [previsao, setPrevisao] = useState('');
  const [observacao, setObservacao] = useState('');

  const qtdNumerica = Number(quantidade) || 0;
  const valorNumerico = Number(valorUnitario) || 0;
  const totalEstimado = qtdNumerica * valorNumerico;

  const totalPendentes = pedidos.filter((p) => p.status === 'Pendente').length;
  const totalEntregues = pedidos.filter((p) => p.status === 'Entregue').length;

  const [produtos, setProdutos] = useState([]);

useEffect(() => {
  fetch('/api/pedidos')
    .then((res) => (res.ok ? res.json() : Promise.reject(res)))
    .then((lista) => setPedidos(lista))
    .catch(() => alert('Erro ao carregar os pedidos.'));

  fetch('/api/produtos')
    .then((res) => (res.ok ? res.json() : Promise.reject(res)))
    .then((lista) => setProdutos(lista))
    .catch(() => alert('Erro ao carregar os produtos.'));
}, []);

  function adicionarPedido(novoPedido) {
    setPedidos((pedidosAtuais) => [novoPedido, ...pedidosAtuais]);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!fornecedor.trim() || !produto.trim() || qtdNumerica <= 0 || valorNumerico <= 0) {
      alert('Preencha fornecedor, produto, quantidade e valor unitário válidos.');
      return;
    }

   const res = await fetch('/api/pedidos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        fornecedor: fornecedor.trim(),
        id_produto: Number(produto),
        quantidade: qtdNumerica,
        valorUnitario: valorNumerico,
        previsao: previsao || null,
        observacao: observacao.trim(),
      }),
    });
    const resposta = await res.json();

    if (!res.ok) {
      alert(resposta.erro);
      return;
    }

    adicionarPedido(resposta);

    setFornecedor('');
    setProduto('');
    setQuantidade(1);
    setValorUnitario('');
    setPrevisao('');
    setObservacao('');
  }

  function alternarStatus(id) {
    setPedidos((pedidosAtuais) =>
      pedidosAtuais.map((pedido) =>
        pedido.id === id
          ? {
              ...pedido,
              status: pedido.status === 'Pendente' ? 'Entregue' : 'Pendente',
            }
          : pedido
      )
    );
  }

  return (
    <div className="pagina-pedidos">
      <header className="pedidos-header">
        <div className="header-conteudo">
          <a href="../" className="btn-voltar">← Voltar</a>

          <div className="header-titulos">
            <h1>Gestão de Pedidos</h1>
            <p>Controle de compras e reposição de estoque</p>
          </div>

          <div className="header-espaco"></div>
        </div>
      </header>

      <main className="pedidos-main">
        {/* Seção 1: Resumo */}
        <section className="secao-resumo">
          <div className="card-resumo">
            <span>Pendentes</span>
            <strong>{totalPendentes}</strong>
          </div>
          <div className="card-resumo">
            <span>Entregues</span>
            <strong>{totalEntregues}</strong>
          </div>
        </section>

        {/* Seção 2: Cadastro de Novo Pedido */}
        <section className="secao-cadastro">
          <h2>Novo Pedido</h2>

          <form className="form-pedido" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="campo-form">
                <label htmlFor="fornecedor">Fornecedor *</label>
                <input
                  id="fornecedor"
                  type="text"
                  placeholder="Ex: Atacadão Alimentos"
                  value={fornecedor}
                  onChange={(e) => setFornecedor(e.target.value)}
                />
              </div>

              <div className="campo-form">
                <label htmlFor="produto">Produto *</label>
                <select id="produto"
                value={produto}
                onChange={(e) => setProduto(e.target.value)}>
                <option value="">Selecione um produto</option>
                {produtos.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nome}
                    </option>
                ))}
              </select>
              </div>

              <div className="campo-form">
                <label htmlFor="quantidade">Quantidade *</label>
                <input
                  id="quantidade"
                  type="number"
                  min="1"
                  value={quantidade}
                  onChange={(e) => setQuantidade(e.target.value)}
                />
              </div>

              <div className="campo-form">
                <label htmlFor="valorUnitario">Valor Unitário (R$) *</label>
                <input
                  id="valorUnitario"
                  type="number"
                  step="0.01"
                  min="0.01"
                  placeholder="0.00"
                  value={valorUnitario}
                  onChange={(e) => setValorUnitario(e.target.value)}
                />
              </div>

              <div className="campo-form">
                <label htmlFor="previsao">Previsão de Entrega</label>
                <input
                  id="previsao"
                  type="date"
                  value={previsao}
                  onChange={(e) => setPrevisao(e.target.value)}
                />
              </div>

              <div className="campo-form">
                <label>Total Estimado</label>
                <div className="total-box">
                  R$ {totalEstimado.toFixed(2).replace('.', ',')}
                </div>
              </div>
            </div>

            <div className="campo-form">
              <label htmlFor="observacao">Observações</label>
              <input
                id="observacao"
                type="text"
                placeholder="Ex: Conferir validade dos lotes na chegada"
                value={observacao}
                onChange={(e) => setObservacao(e.target.value)}
              />
            </div>

            <div className="form-acoes">
              <button type="submit" className="btn-primario">
                + Registrar Pedido
              </button>
            </div>
          </form>
        </section>

        {/* Seção 3: Lista de Pedidos */}
        <section className="secao-lista">
          <h2>Pedidos Realizados</h2>

          <div className="lista-pedidos">
            {pedidos.length === 0 ? (
              <p className="lista-vazia">
                Nenhum pedido cadastrado ainda. Use o formulário acima para registrar o primeiro pedido.
              </p>
            ) : (
              pedidos.map((pedido) => {
                const subtotal = pedido.quantidade * pedido.valorUnitario;
                return (
                  <div key={pedido.id} className="item-pedido">
                    <div className="item-info">
                      <strong>{pedido.produto}</strong>
                      <span>Fornecedor: {pedido.fornecedor}</span>
                      <span>
                        Qtd: {pedido.quantidade} • Unitário: R$ {pedido.valorUnitario.toFixed(2).replace('.', ',')} • Total: R$ {subtotal.toFixed(2).replace('.', ',')}
                      </span>
                      <span>Previsão: {pedido.previsao}</span>
                      {pedido.observacao && <span>Obs.: {pedido.observacao}</span>}
                    </div>

                    <div className="item-acoes">
                      <span
                        className={`badge-status ${
                          pedido.status === 'Entregue' ? 'status-entregue' : 'status-pendente'
                        }`}
                      >
                        {pedido.status}
                      </span>

                      <button
                        type="button"
                        className="btn-secundario"
                        onClick={() => alternarStatus(pedido.id)}
                      >
                        {pedido.status === 'Pendente' ? 'Marcar Entregue' : 'Marcar Pendente'}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>
      </main>

      <footer className="pedidos-footer">
        <p>Sistema de Estoque • Projeto Web</p>
      </footer>
    </div>
  );
}