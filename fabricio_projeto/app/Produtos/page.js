'use client';

import { useState, useEffect } from 'react';
import './style.css';

export default function ProdutosPage() {

  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState('');
  const [categoria, setCategoria] = useState('');
  const [preco, setPreco] = useState('');
  const [quantidade, setQuantidade] = useState(1);
  const [descricao, setDescricao] = useState('');
  const [pesquisa, setPesquisa] = useState('');
  const [produtoEditando, setProdutoEditando] = useState(null);

  const totalProdutos = produtos.length;

  const totalEstoque = produtos.reduce(
    (total, produto) => total + produto.quantidade,
    0
  );

  const valorEstoque = produtos.reduce(
    (total, produto) => total + produto.preco * produto.quantidade,
    0
  );

  const produtosFiltrados = produtos.filter((produto) =>
    `${produto.nome} ${produto.categoria}`
      .toLowerCase()
      .includes(pesquisa.toLowerCase())
  );

  useEffect(() => {
  fetch('/api/produtos')
    .then((res) => (res.ok ? res.json() : Promise.reject(res)))
    .then((lista) => setProdutos(lista))
    .catch(() => alert('Erro ao carregar os produtos.'));
  }, []);

  function limparFormulario() {
    setNome('');
    setCategoria('');
    setPreco('');
    setQuantidade(1);
    setDescricao('');
    setProdutoEditando(null);
  }

  
async function handleSubmit(e) {
  e.preventDefault();

  if (
    !nome.trim() ||
    !categoria.trim() ||
    Number(preco) <= 0 ||
    Number(quantidade) < 0
  ) {
    alert('Preencha os campos obrigatórios corretamente.');
    return;
  }

  const dadosProduto = {
    nome: nome.trim(),
    categoria: categoria.trim(),
    preco: Number(preco),
    quantidade: Number(quantidade),
    descricao: descricao.trim(),
  };

  try {
    const editando = produtoEditando !== null;

    const res = await fetch(
      editando
        ? `/api/produtos/${produtoEditando}`
        : '/api/produtos',
      {
        method: editando ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosProduto),
      }
    );

    const resposta = await res.json().catch(() => null);

    if (!res.ok) {
      alert(resposta?.erro || 'Erro ao salvar o produto.');
      return;
    }

    if (editando) {
      setProdutos((atuais) =>
        atuais.map((produto) =>
          produto.id === produtoEditando ? resposta : produto
        )
      );
    } else {
      setProdutos((atuais) => [resposta, ...atuais]);
    }

    limparFormulario();
    alert(editando
      ? 'Produto atualizado com sucesso!'
      : 'Produto cadastrado com sucesso!'
    );
  } catch (error) {
    console.error(error);
    alert('Não foi possível conectar ao servidor.');
  }
}


  function editarProduto(produto) {
    setProdutoEditando(produto.id);
    setNome(produto.nome);
    setCategoria(produto.categoria);
    setPreco(String(produto.preco));
    setQuantidade(produto.quantidade);
    setDescricao(produto.descricao);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  
async function excluirProduto(id) {
  const confirmar = window.confirm(
    'Tem certeza que deseja excluir este produto?'
  );

  if (!confirmar) return;

  try {
    const res = await fetch(`/api/produtos/${id}`, {
      method: 'DELETE',
    });

    const resposta = await res.json().catch(() => null);

    if (!res.ok) {
      alert(resposta?.erro || 'Erro ao excluir o produto.');
      return;
    }

    setProdutos((atuais) =>
      atuais.filter((produto) => produto.id !== id)
    );

    if (produtoEditando === id) {
      limparFormulario();
    }

    alert('Produto excluído com sucesso!');
  } catch (error) {
    console.error(error);
    alert('Não foi possível conectar ao servidor.');
  }
}

  function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  }

  return (
    <div className="pagina-produtos">

      <header className="produtos-header">
        <div className="header-conteudo">
          <a href="/" className="btn-voltar">← Voltar</a>

          <div className="header-titulos">
            <h1>Gestão de Produtos</h1>
            <p>Controle e gerenciamento de produtos em estoque</p>
          </div>

          <div className="header-espaco"></div>
        </div>
      </header>

      <main className="produtos-main">

        {/* Resumo */}
        <section className="secao-resumo">
          <div className="card-resumo">
            <span>Produtos Cadastrados</span>
            <strong>{totalProdutos}</strong>
          </div>

          <div className="card-resumo">
            <span>Unidades em Estoque</span>
            <strong>{totalEstoque}</strong>
          </div>

          <div className="card-resumo">
            <span>Valor Total em Estoque</span>
            <strong>{formatarMoeda(valorEstoque)}</strong>
          </div>
        </section>

        {/* Cadastro */}
        <section className="secao-cadastro">
          <h2>
            {produtoEditando !== null
              ? 'Editar Produto'
              : 'Novo Produto'}
          </h2>

          <form className="form-produto" onSubmit={handleSubmit}>

            <div className="form-grid">

              <div className="campo-form">
                <label htmlFor="nome">Nome do Produto *</label>
                <input
                  id="nome"
                  type="text"
                  placeholder="Ex: Arroz 5kg"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  required
                />
              </div>

              <div className="campo-form">
                <label htmlFor="categoria">Categoria *</label>
                <input
                  id="categoria"
                  type="text"
                  placeholder="Ex: Alimentos"
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                  required
                />
              </div>

              <div className="campo-form">
                <label htmlFor="preco">Preço Unitário (R$) *</label>
                <input
                  id="preco"
                  type="number"
                  step="0.01"
                  min="0.01"
                  placeholder="0.00"
                  value={preco}
                  onChange={(e) => setPreco(e.target.value)}
                  required
                />
              </div>

              <div className="campo-form">
                <label htmlFor="quantidade">Quantidade em Estoque *</label>
                <input
                  id="quantidade"
                  type="number"
                  min="0"
                  value={quantidade}
                  onChange={(e) => setQuantidade(e.target.value)}
                  required
                />
              </div>

            </div>

            <div className="campo-form">
              <label htmlFor="descricao">Descrição</label>
              <input
                id="descricao"
                type="text"
                placeholder="Informações adicionais sobre o produto"
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
              />
            </div>

            <div className="form-acoes">
              {produtoEditando !== null && (
                <button
                  type="button"
                  className="btn-cancelar"
                  onClick={limparFormulario}
                >
                  Cancelar
                </button>
              )}

              <button type="submit" className="btn-primario">
                {produtoEditando !== null
                  ? 'Salvar Alterações'
                  : '+ Cadastrar Produto'}
              </button>
            </div>

          </form>
        </section>

        {/* Lista */}
        <section className="secao-lista">

          <h2>Produtos Cadastrados</h2>

          <div className="barra-pesquisa">
            <input
              type="text"
              placeholder="Pesquisar por nome ou categoria..."
              value={pesquisa}
              onChange={(e) => setPesquisa(e.target.value)}
            />
          </div>

          <div className="lista-produtos">

            {produtosFiltrados.length === 0 ? (

              <p className="lista-vazia">
                {produtos.length === 0
                  ? 'Nenhum produto cadastrado ainda. Utilize o formulário acima para adicionar o primeiro produto.'
                  : 'Nenhum produto encontrado para essa pesquisa.'}
              </p>

            ) : (

              produtosFiltrados.map((produto) => (

                <div key={produto.id} className="item-produto">

                  <div className="item-info">
                    <strong>{produto.nome}</strong>

                    <span>Categoria: {produto.categoria}</span>

                    <span>
                      Preço: {formatarMoeda(produto.preco)}
                      {' '}•{' '}
                      Quantidade: {produto.quantidade}
                    </span>

                    <span>
                      Valor em estoque: {formatarMoeda(
                        produto.preco * produto.quantidade
                      )}
                    </span>

                    {produto.descricao && (
                      <span>Descrição: {produto.descricao}</span>
                    )}
                  </div>

                  <div className="item-acoes">

                    <span className={`badge-estoque ${
                      produto.quantidade === 0
                        ? 'estoque-esgotado'
                        : produto.quantidade <= 5
                          ? 'estoque-baixo'
                          : 'estoque-disponivel'
                    }`}>
                      {produto.quantidade === 0
                        ? 'Sem estoque'
                        : produto.quantidade <= 5
                          ? 'Estoque baixo'
                          : 'Disponível'}
                    </span>

                    <button
                      type="button"
                      className="btn-secundario"
                      onClick={() => editarProduto(produto)}
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      className="btn-excluir"
                      onClick={() => excluirProduto(produto.id)}
                    >
                      Excluir
                    </button>

                  </div>

                </div>

              ))

            )}

          </div>
        </section>

      </main>

      <footer className="produtos-footer">
        <p>Sistema de Estoque • Projeto de Programação Web</p>
      </footer>

    </div>
  );
}
