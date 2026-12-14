export const CAMPOS = `id_pedido, status, previsao, observacao,
  pedido_prod(quant_prod, valor_unitario, produto(nome_prod), fornecedores(for_nome))`;

export function paraFront(p: any) {
  const item = p.pedido_prod?.[0];
  return {
    id: p.id_pedido,
    produto: item?.produto?.nome_prod ?? '-',
    fornecedor: item?.fornecedores?.for_nome ?? '-',
    quantidade: item?.quant_prod ?? 0,
    valorUnitario: Number(item?.valor_unitario ?? 0),
    previsao: p.previsao ?? 'A combinar',
    status: p.status,
    observacao: p.observacao ?? '',
  };
}

const idOk = (n: unknown) => Number.isInteger(n) && (n as number) > 0;

export async function lerPedido(request: Request) {
  const body = await request.json().catch(() => null);
  const { produtoId, fornecedorId, quantidade, valorUnitario,
    previsao, observacao = '' } = body ?? {};

  if (!idOk(produtoId) || !idOk(fornecedorId) ||
      !Number.isInteger(quantidade) || quantidade < 1 ||
      !Number.isFinite(valorUnitario) || valorUnitario <= 0 ||
      typeof observacao !== 'string' || observacao.length > 255) return null;

  return {
    pedido: { previsao: previsao || null, observacao: observacao.trim() },
    item: {
      id_produto: produtoId,
      id_fornecedor: fornecedorId,
      quant_prod: quantidade,
      valor_unitario: valorUnitario,
    },
  };
}