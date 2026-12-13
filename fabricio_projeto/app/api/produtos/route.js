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

export async function POST() {
  const body = await.request.json()
}