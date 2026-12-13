import { supabase } from "@/lib/supabase";

export async function GET() {
  try {
    const { data, error } = await supabase.from("produto").select("*");

    if (error) {
      console.log(error);
      return Response.json({ error: error.message }, { status: 500 }); // caminho 1
    }

    return Response.json(data); // caminho 2
  } catch (e) {
    return Response.json({ error: "Erro inesperado" }, { status: 500 }); // caminho 3
  }
}

export async function POST(request: Request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ erro: "JSON inválido" }, { status: 400 });
  }

  const { nome, telefone } = body ?? {};
  if (typeof nome !== "string" || nome.trim() === "") {
    return Response.json({ erro: "Nome é obrigatório" }, { status: 400 });
  }

  const { data, error } = await supabase // o mesmo client do seu GET
    .from("fornecedor")
    .insert({ nome: nome.trim(), telefone })
    .select()
    .single();

  if (error) {
    console.error(error); 
    return Response.json({ erro: "Erro ao salvar" }, { status: 500 });
  }

  return Response.json(data, { status: 201 });
}