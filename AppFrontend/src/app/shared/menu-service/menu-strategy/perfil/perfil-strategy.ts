import { MenuStrategy } from '../abstractions/menu.strategy.interface';

export class PerfilStrategy extends MenuStrategy  {
    
    constructor(url: string) {
       super(url);
    }

    setMenuName(): string {
        return 'perfil';
    }
}