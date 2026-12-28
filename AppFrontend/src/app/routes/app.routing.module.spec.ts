import { LocationStrategy, PathLocationStrategy } from "@angular/common";
import { TestBed } from "@angular/core/testing";
import { Router } from "@angular/router";
import { CommonModule } from '@angular/common';
import { PageNotFoundComponent } from "../core";
import { PrivacyComponent } from "../core/privacy/privacy.component";
import { AcessoComponent } from "../pages/acesso/acesso.component";
import { DashboardComponent } from "../pages/dashboard/dashboard.component";
import { AuthGuard } from "../../../src/provider/auth.guard";
import { AppRoutingModule } from './app.routing.module';

describe('AppRoutingModule', () => {
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, AppRoutingModule],
      providers: [AuthGuard],
    }).compileComponents();

    router = TestBed.inject(Router);
  });

  it('should configure LocationStrategy as PathLocationStrategy', () => {
    const locationStrategy = TestBed.inject(LocationStrategy);
    expect(locationStrategy instanceof PathLocationStrategy).toBeTrue();
  });

  it('should route authenticated pages and home alias to dashboard', () => {
    const directRoutes = [
      { path: 'register', component: AcessoComponent },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'privacy', component: PrivacyComponent },
      { path: '**', component: PageNotFoundComponent }
    ];

    directRoutes.forEach(r => {
      const route = router.config.find(rt => rt.path === r.path);
      expect(route).toBeTruthy();
      expect(route?.component).toBe(r.component);
    });

    const homeRoute = router.config.find(route => route.path === 'home');
    expect(homeRoute?.redirectTo).toBe('dashboard');

    const rootRoute = router.config.find(route => route.path === '');
    expect(rootRoute?.redirectTo).toBe('dashboard');
  });
});
