import { supabase } from '@/lib/supabase';
import { erro, falhaBanco } from '@/lib/respostas';
import { CAMPOS, paraFront, lerPedido } from '@/lib/pedidos';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { data, error } = await supabase
    .from('pedido')
    .select(CAMPOS)
    .order('id_pedido', { ascending: false });

  if (error) return falhaBanco(error);
  return Response.json(data.map(paraFront));
}

export async function POST(request) {
  const dados = await lerPedido(request);
  if (!dados) return erro('Dados inválidos', 400);

  const { data: pedido, error } = await supabase
    .from('pedido')
    .insert(dados.pedido)
    .select('id_pedido')
    .single();

  if (error) return falhaBanco(error);

  const { error: erroItem } = await supabase
    .from('pedido_prod')
    .insert({ id_pedido: pedido.id_pedido, ...dados.item });

    if (erroItem) {
    const { error: erroDesfazer } = await supabase
      .from('pedido')
      .delete()
      .eq('id_pedido', pedido.id_pedido);

    if (erroDesfazer) console.error(erroDesfazer);
    return falhaBanco(erroItem);
  }

  const { data, error: erroBusca } = await supabase
    .from('pedido')
    .select(CAMPOS)
    .eq('id_pedido', pedido.id_pedido)
    .single();

  if (erroBusca) return falhaBanco(erroBusca);
  return Response.json(paraFront(data), { status: 201 });
}