import { ICategoria } from "./ICategoria";

export interface IReceita {
  id: string | number | null;
  categoria?: ICategoria;
  data: Date | string | null;
  descricao: string;
  valor: number;
}
