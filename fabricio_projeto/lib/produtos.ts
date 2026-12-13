export function paraFront(p: any) {
  return {
    id: p.id_produto,
    nome: p.nome_prod ?? '',
    categoria: p.tipo_prod ?? '',
    preco: Number(p.preco ?? 0),
    quantidade: p.quant_prod ?? 0,
    descricao: p.descricao ?? '',
  };
}

const textoOk = (t: unknown) =>
  typeof t === 'string' && t.trim() !== '' && t.length <= 255;

export async function lerProduto(request: Request) {
  const body = await request.json().catch(() => null);
  const { nome, categoria, preco, quantidade, descricao = '' } = body ?? {};

  if (!textoOk(nome) || !textoOk(categoria) ||
      !Number.isFinite(preco) || preco <= 0 ||
      !Number.isInteger(quantidade) || quantidade < 0 ||
      typeof descricao !== 'string' || descricao.length > 255) return null;

  return {
    nome_prod: nome.trim(),
    tipo_prod: categoria.trim(),
    preco,
    quant_prod: quantidade,
    descricao: descricao.trim(),
  };
}