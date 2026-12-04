import { OnInit } from '@angular/core';
import { MenuStrategy } from '..';

export class CategoriaStrategy extends MenuStrategy  implements OnInit {

    constructor(url: string) {
        super(url);
    }

    public setMenuName(): string {
        return 'Categorias';
    }
}