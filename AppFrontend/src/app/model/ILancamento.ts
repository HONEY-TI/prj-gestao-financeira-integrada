export interface ILancamento {
  id: string | number;
  idDespesa: string | number | null;
  idReceita: string | number | null;
  data: Date | string | null;
  tipoCategoria: string;
  categoria: string;
  descricao: string;
  valor: number;
}
