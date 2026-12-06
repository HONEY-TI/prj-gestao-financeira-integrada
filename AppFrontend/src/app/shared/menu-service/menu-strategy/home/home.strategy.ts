import { MenuStrategy } from '..';

export class HomeStrategy extends MenuStrategy  {

    constructor(url: string) {
        super(url);
    }

    setMenuName(): string {
        return 'Home';
    }
}
