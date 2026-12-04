import { MenuStrategy } from '../abstractions/menu.strategy.interface';

export class LancamentoStrategy extends MenuStrategy  {

    constructor(url: string) {
        super(url);
    }

    setMenuName(): string {
        return 'Lançamentos';
    }
}