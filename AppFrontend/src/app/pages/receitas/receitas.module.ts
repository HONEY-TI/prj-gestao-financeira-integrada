import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule } from "@angular/forms";
import { MatNativeDateModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { ReceitasFormComponent } from "./receitas-form/receitas.form.component";
import { ReceitasComponent } from "./receitas.component";
import { ReceitasRoutingModule } from "./receitas.routing.module";
import { MatIconModule } from "@angular/material/icon";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { DataTableModule } from "../../core/ui/data-table/data-table.component.module";
import { BarraFerramentaModule } from "../../core/ui/barra-ferramenta-component/barra-ferramenta.component.module";
import { LayoutModule } from "../../core/layout/layout.module";
import { CurrencyMaskModule } from "ng2-currency-mask";

@NgModule({
  declarations: [ReceitasComponent, ReceitasFormComponent ],
  imports: [CommonModule, ReactiveFormsModule, ReceitasRoutingModule, MatIconModule,
    MatNativeDateModule, MatDatepickerModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, CurrencyMaskModule, DataTableModule, BarraFerramentaModule,
    LayoutModule],
  providers: [ReceitasFormComponent]
})
export class ReceitasModule {}
