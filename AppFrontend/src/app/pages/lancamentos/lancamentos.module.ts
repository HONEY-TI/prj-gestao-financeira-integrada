import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { LancamentosComponent } from "./lancamentos.component";
import { LancamentosRoutingModule } from "./lancamentos.routing.module";
import { ReceitasFormComponent } from "../receitas/receitas-form/receitas.form.component";
import { DespesasFormComponent } from "../despesas/despesas-form/despesas.form.component";
import { ReactiveFormsModule } from "@angular/forms";
import { MatNativeDateModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { DataTableModule } from "../../core/ui/data-table/data-table.component.module";
import { BarraFerramentaModule } from "../../core/ui/barra-ferramenta-component/barra-ferramenta.component.module";
import { LayoutModule } from "../../core/layout/layout.module";

@NgModule({
  declarations: [LancamentosComponent ],
  imports: [CommonModule, LancamentosRoutingModule, ReactiveFormsModule, MatIconModule,
    MatInputModule, MatFormFieldModule, MatNativeDateModule, MatDatepickerModule,
    DataTableModule, BarraFerramentaModule, LayoutModule],
  providers: [DespesasFormComponent, ReceitasFormComponent]
})
export class LancamentosModule {}
