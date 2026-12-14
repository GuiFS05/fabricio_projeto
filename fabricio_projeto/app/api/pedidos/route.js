import { supabase } from '@/lib/supabase';
import { erro, falhaBanco } from '@/lib/respostas';
import  { lerPedido } from '@/lib/pedidos'

export async function GET() {
  const { data, error } = await supabase
    .from('pedido').select(CAMPOS).order('id_pedido', { ascending: false });
  if (error) return falhaBanco(error);
  return Response.json(data.map(paraFront).select(CAMPOS));
}

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const { fornecedorId, produtoId, quantidade, valorUnitario,
    previsao = '', observacao = '' } = body ?? {};

  if (!Number.isInteger(fornecedorId) || !Number.isInteger(produtoId) ||
      !Number.isInteger(quantidade) || quantidade < 1 ||
      !Number.isFinite(valorUnitario) || valorUnitario <= 0 ||
      typeof previsao !== 'string' || (previsao && !/^\d{4}-\d{2}-\d{2}$/.test(previsao)) ||
      typeof observacao !== 'string' || observacao.length > 255) {
    return erro('Dados inválidos', 400);
  }

  const { data: pedido, error } = await supabase
    .from('pedido')
    .insert({ previsao: previsao || null, observacao: observacao.trim() })
    .select().single();
  if (error) return falhaBanco(error);

  const { error: erroItem } = await supabase.from('pedido_prod').insert({
    id_pedido: pedido.id_pedido,
    id_produto: produtoId,
    id_fornecedor: fornecedorId,
    quant_prod: quantidade,
    valor_unitario: valorUnitario,
  });
  if (erroItem) {
    await supabase.from('pedido').delete().eq('id_pedido', pedido.id_pedido);
    return falhaBanco(erroItem);
  }

  const { data, error: erroBusca } = await supabase
    .from('pedido').select(CAMPOS).eq('id_pedido', pedido.id_pedido).single();
  if (erroBusca) return falhaBanco(erroBusca);
  return Response.json(paraFront(data), { status: 201 });
}