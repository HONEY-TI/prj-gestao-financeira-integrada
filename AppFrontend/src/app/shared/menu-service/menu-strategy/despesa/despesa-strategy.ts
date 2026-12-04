import { MenuStrategy } from '../abstractions/menu.strategy.interface';

export class DespesaStrategy extends MenuStrategy  {

    constructor(url: string) {
        super(url);
    }

    public setMenuName(): string {
        return 'Despesas';
    }
}