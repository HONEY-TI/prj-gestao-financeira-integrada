import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConfiguracoesRoutingModule } from './configuracoes.routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { ChangeAvatarComponent } from './change-avatar/change-avatar.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { ConfiguracoesComponent } from './configuracoes.component';
import { DeleteDPComponent } from './delete-dados-pessoais/deleteDP.component';
import { FormsModule } from '@angular/forms';
import { BarraFerramentaModule } from '../../core/ui/barra-ferramenta-component/barra-ferramenta.component.module';
import { LayoutModule } from '../../core/layout/layout.module';


@NgModule({
  declarations : [ConfiguracoesComponent, ChangeAvatarComponent, ChangePasswordComponent, DeleteDPComponent],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, ConfiguracoesRoutingModule,
    MatIconModule, MatFormFieldModule, MatInputModule, MatCheckboxModule,
    BarraFerramentaModule, LayoutModule]
})

export class ConfiguracoesModule {}

