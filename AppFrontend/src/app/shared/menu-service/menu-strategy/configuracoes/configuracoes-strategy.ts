import { MenuStrategy } from '..';

export class ConfiguracoesStrategy extends MenuStrategy  {

    constructor(url: string) {
        super(url);
    }

    setMenuName(): string {
        return 'Configurações';
    }
}