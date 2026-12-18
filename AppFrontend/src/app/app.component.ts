import { Component } from '@angular/core';
import { DevToolsGuardService } from './shared/dev-tools-guard-service/dev-tools-guard.service';
import { LoadingService } from './core/ui/loading';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false
})

export class AppComponent {
  constructor(
    private readonly devToolsGuard: DevToolsGuardService,
    private readonly loading: LoadingService,
  ) {}
}
