import { supabase } from '@/lib/supabase';
import { erro, falhaBanco } from '@/lib/respostas';
import { lerProduto, paraFront } from '@/lib/produtos';


export async function GET() {
  const { data, error } = await supabase.from('produto').select('*').order('id_produto', { ascending: false });
  if (error) return falhaBanco(error);
  return Response.json(data.map(paraFront));
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ erro: 'JSON inválido' }, { status: 400 });
  }

  const { nome, categoria, preco, quantidade, descricao } = body ?? {};

  if (typeof nome !== 'string' || !nome.trim()) {
    return Response.json({ erro: 'Nome é obrigatório' }, { status: 400 });
  }
  if (typeof categoria !== 'string' || !categoria.trim()) {
    return Response.json({ erro: 'Categoria é obrigatória' }, { status: 400 });
  }
  if (!Number.isFinite(preco) || preco <= 0) {
    return Response.json({ erro: 'Preço inválido' }, { status: 400 });
  }
  if (!Number.isInteger(quantidade) || quantidade < 0) {
    return Response.json({ erro: 'Quantidade inválida' }, { status: 400 });
  }

  // Aqui os nomes do front viram os nomes das colunas do banco
  const { data, error } = await supabase
    .from('produto')
    .insert({
      nome_prod: nome.trim(),
      tipo_prod: categoria.trim(),
      preco,
      quant_prod: quantidade,
      descricao: typeof descricao === 'string' ? descricao.trim() : '',
    })
    .select()
    .single();

  if (error) {
    console.error(error);
    return Response.json({ erro: 'Erro ao salvar o produto' }, { status: 500 });
  }

  return Response.json(data, { status: 201 });
}
