import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { BarChartComponent } from "../../core/ui";
import { DashboardService } from "../../services";
import { DashboardComponent } from "./dashboard.component";
import { DashboardRoutingModule } from "./dashboard.routing.module";
import { BarraFerramentaModule } from "../../core/ui/barra-ferramenta-component/barra-ferramenta.component.module";
import { LayoutModule } from "../../core/layout/layout.module";

@NgModule({
  declarations: [DashboardComponent ],
  imports: [CommonModule, DashboardRoutingModule, BarChartComponent, BarraFerramentaModule,
    LayoutModule],
  providers: [DashboardService ]
})

export class DashboardModule {}
