import { Router } from '@angular/router';
import { MenuStrategy } from '..';

export class InvalidStrategy extends MenuStrategy  {

    constructor(url: string) {
        super(url);
    }

    setMenuName(): string {
        return 'Dashboard';
    }
}
