export const CAMPOS = `
  id_pedido,
  status,
  previsao,
  observacao,
  pedido_prod (
    id_produto,
    id_fornecedor,
    quant_prod,
    valor_unitario,
    produto (
      nome_prod
    )
  )
`;

export interface PedidoFront {
  id: number;
  produto: string;
  fornecedor: string;
  quantidade: number;
  valorUnitario: number;
  previsao: string | null;
  status: string;
  observacao: string;
}

export interface DadosPedidoBanco {
  pedido: {
    status: string;
    previsao: string | null;
    observacao: string | null;
  };
  item: {
    id_produto: number;
    id_fornecedor: number | null;
    quant_prod: number;
    valor_unitario: number;
  };
}

export function paraFront(registro: any): PedidoFront {
  const item = Array.isArray(registro?.pedido_prod)
    ? registro.pedido_prod[0]
    : registro?.pedido_prod;

  const produtoObj = Array.isArray(item?.produto)
    ? item?.produto[0]
    : item?.produto;

  return {
    id: registro.id_pedido,
    produto: produtoObj?.nome_prod ?? `Produto #${item?.id_produto ?? ''}`,
    fornecedor: item?.id_fornecedor ? `Fornecedor #${item.id_fornecedor}` : 'Sem fornecedor',
    quantidade: Number(item?.quant_prod ?? 0),
    valorUnitario: Number(item?.valor_unitario ?? 0),
    previsao: registro.previsao ?? null,
    status: registro.status ?? 'Pendente',
    observacao: registro.observacao ?? '',
  };
}

export async function lerPedido(request: Request): Promise<DadosPedidoBanco | null> {
  let body: any;
  try {
    body = await request.json();
  } catch {
    return null;
  }

  const produtoId = Number(body?.produtoId ?? body?.id_produto);
  const quantidade = Number(body?.quantidade);
  const valorUnitario = Number(body?.valorUnitario);

  if (!Number.isInteger(produtoId) || produtoId <= 0) return null;
  if (!Number.isFinite(quantidade) || quantidade < 1) return null;
  if (!Number.isFinite(valorUnitario) || valorUnitario <= 0) return null;

  const fornecedorBruto = body?.fornecedorId;
  const fornecedorId =
    fornecedorBruto === null || fornecedorBruto === undefined || fornecedorBruto === ''
      ? null
      : Number(fornecedorBruto);

  if (fornecedorId !== null && (!Number.isInteger(fornecedorId) || fornecedorId <= 0)) {
    return null;
  }

  return {
    pedido: {
      status: typeof body?.status === 'string' && body.status.trim() ? body.status.trim() : 'Pendente',
      previsao: body?.previsao ? String(body.previsao) : null,
      observacao: typeof body?.observacao === 'string' ? body.observacao.trim() : '',
    },
    item: {
      id_produto: produtoId,
      id_fornecedor: fornecedorId,
      quant_prod: quantidade,
      valor_unitario: valorUnitario,
    },
  };
}