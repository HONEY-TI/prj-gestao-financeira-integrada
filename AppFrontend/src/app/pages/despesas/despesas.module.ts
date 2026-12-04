import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule } from "@angular/forms";
import { MatNativeDateModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatIconModule } from "@angular/material/icon";
import { DespesasFormComponent } from "./despesas-form/despesas.form.component";
import { DespesasComponent } from "./despesas.component";
import { DespesasRoutingModule } from "./despesas.routing.module";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { DataTableModule } from "../../core/ui/data-table/data-table.component.module";
import { BarraFerramentaModule } from "../../core/ui/barra-ferramenta-component/barra-ferramenta.component.module";
import { LayoutModule } from "../../core/layout/layout.module";
import { CurrencyMaskModule } from "ng2-currency-mask";

@NgModule({
  declarations: [DespesasComponent, DespesasFormComponent ],
  imports: [CommonModule, ReactiveFormsModule, DespesasRoutingModule, MatIconModule,
    MatNativeDateModule, MatDatepickerModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, CurrencyMaskModule, DataTableModule, BarraFerramentaModule,
    LayoutModule],
  providers: [DespesasFormComponent]
})

export class DespesasModule {}
