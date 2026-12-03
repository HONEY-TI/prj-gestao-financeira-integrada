import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { CategoriasFormComponent } from "./categorias-form/categorias.form.component";
import { CategoriasComponent } from "./categorias.component";
import { CategoriaRoutingModule } from "./categorias.routing.module";
import { CategoriaService } from "../../services";
import { MatIconModule } from "@angular/material/icon";
import { DataTableModule } from "../../core/ui/data-table/data-table.component.module";
import { BarraFerramentaModule } from "../../core/ui/barra-ferramenta-component/barra-ferramenta.component.module";
import { ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { LayoutModule } from "../../core/layout/layout.module";

@NgModule({
  declarations: [CategoriasComponent, CategoriasFormComponent],
  imports: [CommonModule, ReactiveFormsModule, CategoriaRoutingModule, MatIconModule,
    MatFormFieldModule, MatInputModule, MatSelectModule, DataTableModule,
    BarraFerramentaModule, LayoutModule],
  providers: [CategoriaService]
})

export class CategoriasModule { }
