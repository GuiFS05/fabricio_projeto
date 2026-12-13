export function erro(mensagem: string, status: number) {
  return Response.json({ erro: mensagem }, { status });
}

export function falhaBanco(error: unknown) {
  console.error(error);
  return erro('Erro no banco de dados', 500);
}