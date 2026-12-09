
'use client';

import { useState } from 'react';
import './style.css';

export default function Produtos() {
  const [nome, setNome] = useState('');
  const [categoria, setCategoria] = useState('');
  const [preco, setPreco] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [descricao, setDescricao] = useState('');

  const [produtos, setProdutos] = useState([]);
  const [pesquisa, setPesquisa] = useState('');
  const [produtoEditando, setProdutoEditando] = useState(null);

  function cadastrarProduto(e) {
    e.preventDefault();

    if (!nome.trim() || !categoria.trim() || !preco || !quantidade) {
      alert('Preencha todos os campos obrigatórios.');
      return;
    }

    const novoProduto = {
      id: Date.now(),
      nome,
      categoria,
      preco: Number(preco),
      quantidade: Number(quantidade),
      descricao,
    };

    setProdutos((produtosAtuais) => [...produtosAtuais, novoProduto]);

    limparFormulario();
  }

  function editarProduto(produto) {
    setProdutoEditando(produto.id);
    setNome(produto.nome);
    setCategoria(produto.categoria);
    setPreco(String(produto.preco));
    setQuantidade(String(produto.quantidade));
    setDescricao(produto.descricao);
  }

  function salvarEdicao(e) {
    e.preventDefault();

    if (!nome.trim() || !categoria.trim() || !preco || !quantidade) {
      alert('Preencha todos os campos obrigatórios.');
      return;
    }

    setProdutos((produtosAtuais) =>
      produtosAtuais.map((produto) =>
        produto.id === produtoEditando
          ? {
              ...produto,
              nome,
              categoria,
              preco: Number(preco),
              quantidade: Number(quantidade),
              descricao,
            }
          : produto
      )
    );

    limparFormulario();
  }

  function excluirProduto(id) {
    const confirmar = window.confirm(
      'Tem certeza que deseja excluir este produto?'
    );

    if (!confirmar) return;

    setProdutos((produtosAtuais) =>
      produtosAtuais.filter((produto) => produto.id !== id)
    );

    if (produtoEditando === id) {
      limparFormulario();
    }
  }

  function limparFormulario() {
    setNome('');
    setCategoria('');
    setPreco('');
    setQuantidade('');
    setDescricao('');
    setProdutoEditando(null);
  }

  const produtosFiltrados = produtos.filter(
    (produto) =>
      produto.nome.toLowerCase().includes(pesquisa.toLowerCase()) ||
      produto.categoria.toLowerCase().includes(pesquisa.toLowerCase())
  );

  const totalProdutos = produtos.length;

  const totalUnidades = produtos.reduce(
    (total, produto) => total + produto.quantidade,
    0
  );

  const valorTotalEstoque = produtos.reduce(
    (total, produto) => total + produto.preco * produto.quantidade,
    0
  );

  return (
    <main className="produtos-container">
      <header className="produtos-header">
        <h1>Produtos</h1>
        <p>Gerencie os produtos do seu estoque.</p>
      </header>

      <section className="produtos-resumo">
        <div className="resumo-card">
          <span className="resumo-label">Total de produtos</span>
          <strong>{totalProdutos}</strong>
        </div>

        <div className="resumo-card">
          <span className="resumo-label">Unidades em estoque</span>
          <strong>{totalUnidades}</strong>
        </div>

        <div className="resumo-card">
          <span className="resumo-label">Valor total do estoque</span>
          <strong>
            {valorTotalEstoque.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL',
            })}
          </strong>
        </div>
      </section>

      <section className="produto-form-card">
        <h2>{produtoEditando ? 'Editar produto' : 'Cadastrar produto'}</h2>

        <form
          className="produto-form"
          onSubmit={produtoEditando ? salvarEdicao : cadastrarProduto}
        >
          <div className="form-group">
            <label htmlFor="nome">Nome do produto</label>
            <input
              id="nome"
              type="text"
              placeholder="Digite o nome do produto"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="categoria">Categoria</label>
            <input
              id="categoria"
              type="text"
              placeholder="Digite a categoria"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="preco">Preço</label>
            <input
              id="preco"
              type="number"
              min="0"
              step="0.01"
              placeholder="0,00"
              value={preco}
              onChange={(e) => setPreco(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="quantidade">Quantidade</label>
            <input
              id="quantidade"
              type="number"
              min="0"
              step="1"
              placeholder="0"
              value={quantidade}
              onChange={(e) => setQuantidade(e.target.value)}
            />
          </div>

          <div className="form-group form-group-full">
            <label htmlFor="descricao">Descrição</label>
            <textarea
              id="descricao"
              placeholder="Descreva o produto"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="produto-button">
              {produtoEditando ? 'Salvar alterações' : 'Cadastrar produto'}
            </button>

            {produtoEditando && (
              <button
                type="button"
                className="produto-cancelar-button"
                onClick={limparFormulario}
              >
                Cancelar edição
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="produto-lista-card">
        <div className="produto-lista-header">
          <h2>Produtos cadastrados</h2>
          <span>{produtosFiltrados.length} produtos</span>
        </div>

        <div className="produto-pesquisa">
          <input
            type="text"
            placeholder="Pesquisar por nome ou categoria..."
            value={pesquisa}
            onChange={(e) => setPesquisa(e.target.value)}
          />
        </div>

        {produtosFiltrados.length === 0 ? (
          <p className="produto-lista-vazia">
            {pesquisa
              ? 'Nenhum produto encontrado.'
              : 'Nenhum produto cadastrado ainda.'}
          </p>
        ) : (
          <div className="produto-lista">
            {produtosFiltrados.map((produto) => (
              <div className="produto-item" key={produto.id}>
                <div className="produto-item-info">
                  <h3>{produto.nome}</h3>
                  <p>{produto.categoria}</p>

                  {produto.descricao && <p>{produto.descricao}</p>}
                </div>

                <div className="produto-item-dados">
                  <span>
                    R$ {produto.preco.toFixed(2).replace('.', ',')}
                  </span>
                  <span>Quantidade: {produto.quantidade}</span>
                </div>

                <button
                  type="button"
                  className="produto-editar-button"
                  onClick={() => editarProduto(produto)}
                >
                  Editar
                </button>

                <button
                  type="button"
                  className="produto-excluir-button"
                  onClick={() => excluirProduto(produto.id)}
                >
                  Excluir
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
