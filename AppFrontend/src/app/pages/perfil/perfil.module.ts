import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PerfilRoutingModule } from './perfil.routing.module';
import { PerfilComponent } from './perfil.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
import { BarraFerramentaModule } from '../../core/ui/barra-ferramenta-component/barra-ferramenta.component.module';
import { LayoutModule } from '../../core/layout/layout.module';



@NgModule({
  declarations: [PerfilComponent ],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, PerfilRoutingModule,
            MatIconModule, MatInputModule, MatFormFieldModule, MatNativeDateModule, NgxMaskDirective, NgxMaskPipe,
            BarraFerramentaModule, LayoutModule],
  providers: [provideNgxMask()]

})
export class PerfilModule { }
