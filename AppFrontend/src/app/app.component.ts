import { Component, inject } from '@angular/core';
import { DevToolsGuardService } from './shared/dev-tools-guard-service/dev-tools-guard.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false
})

export class AppComponent {
  private readonly devToolsGuard = inject(DevToolsGuardService);
}
