import { MenuStrategy } from '../abstractions/menu.strategy.interface';

export class ReceitaStrategy extends MenuStrategy  {
    
    constructor(url: string) {
       super(url);
    }

    setMenuName(): string {
        return 'Receitas';
    }
}