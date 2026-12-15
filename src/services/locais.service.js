// SERVIÇO de Local — regras de negócio. Métodos: listar(), criar(dados).
export class LocaisService {
  constructor(repo) { this.repo = repo; }
  // TODO: listar(), criar(dados).
  async listar() {
    return this.repository.listarTodos();
  }

  async criar(dados) {
    // Nome e cidade precisam estar preenchidos
    const nome = dados?.nome?.trim();
    const cidade = dados?.cidade?.trim();

    if (!nome || !cidade)
      throw new AppError("É obrigatório informar o nome e a cidade do local", 422);

    return this.repository.criar({
    ...dados,
    nome,
    cidade,
    });
  }
}
