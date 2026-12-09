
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

    setNome('');
    setCategoria('');
    setPreco('');
    setQuantidade('');
    setDescricao('');
  }

  return (
    <main className="produtos-container">
      <header className="produtos-header">
        <h1>Produtos</h1>
        <p>Gerencie os produtos do seu estoque.</p>
      </header>

      <section className="produto-form-card">
        <h2>Cadastrar produto</h2>

        <form className="produto-form" onSubmit={cadastrarProduto}>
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

          <button type="submit" className="produto-button">
            Cadastrar produto
          </button>
        </form>
      </section>
    </main>
  );
}
