import { ICategoria } from "./ICategoria";
export interface IDespesa {
  id: number | null;
  categoria?: ICategoria;
  data: Date | string | null;
  descricao: string;
  valor: number;
  dataVencimento: Date | string | null;
}
