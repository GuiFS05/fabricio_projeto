
import { supabase } from '@/lib/supabase';
import { lerProduto, paraFront } from '@/lib/produtos';

export async function PUT(request, { params }) {
  const { id } = await params;
  const idProduto = Number(id);

  if (!Number.isInteger(idProduto) || idProduto <= 0) {
    return Response.json(
      { erro: 'ID de produto inválido' },
      { status: 400 }
    );
  }

  const produto = await lerProduto(request);

  if (!produto) {
    return Response.json(
      { erro: 'Dados do produto inválidos' },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from('produto')
    .update(produto)
    .eq('id_produto', idProduto)
    .select()
    .maybeSingle();

  if (error) {
    console.error(error);
    return Response.json(
      { erro: 'Erro ao atualizar o produto' },
      { status: 500 }
    );
  }

  if (!data) {
    return Response.json(
      { erro: 'Produto não encontrado' },
      { status: 404 }
    );
  }

  return Response.json(paraFront(data));
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const idProduto = Number(id);

  if (!Number.isInteger(idProduto) || idProduto <= 0) {
    return Response.json(
      { erro: 'ID de produto inválido' },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from('produto')
    .delete()
    .eq('id_produto', idProduto)
    .select('id_produto')
    .maybeSingle();

  if (error) {
    console.error(error);
    return Response.json(
      { erro: 'Erro ao excluir o produto' },
      { status: 500 }
    );
  }

  if (!data) {
    return Response.json(
      { erro: 'Produto não encontrado' },
      { status: 404 }
    );
  }

  return Response.json({
    mensagem: 'Produto excluído com sucesso',
  });
}
