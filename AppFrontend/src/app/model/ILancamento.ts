export interface ILancamento {
  id: number;
  idDespesa: number;
  idReceita: number;
  data: Date | string | null;
  tipoCategoria: string;
  categoria: string;
  descricao: string;
  valor: number;
}
