import { MenuStrategy } from '..';

export class DashboardStrategy extends MenuStrategy  {

    constructor(url: string) {
        super(url);
    }
    setMenuName(): string {
        return 'dashboard';
    }
}
