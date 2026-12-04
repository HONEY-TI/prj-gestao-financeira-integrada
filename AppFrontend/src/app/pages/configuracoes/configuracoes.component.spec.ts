import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ConfiguracoesComponent } from "./configuracoes.component";
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { BarraFerramentaModule } from '../../core/ui/barra-ferramenta-component/barra-ferramenta.component.module';
import { LayoutComponent } from '../../core/layout/layout.component';
import { MenuService } from "../../services";

describe('Unit Test ConfiguracoesComponent', () => {
  let component: ConfiguracoesComponent;
  let fixture: ComponentFixture<ConfiguracoesComponent>;
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [CommonModule, FormsModule, ReactiveFormsModule, MatCheckboxModule,
        MatFormFieldModule, MatIconModule, MatInputModule, BarraFerramentaModule,
        LayoutComponent],
      providers: [MenuService ]
    });
    fixture = TestBed.createComponent(ConfiguracoesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    // Assert
    expect(component).toBeTruthy();
  });
});
