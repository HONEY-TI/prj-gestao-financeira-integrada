import { Component } from '@angular/core';
import { DevToolsGuardService } from './shared/dev-tools-guard-service/dev-tools-guard.service';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false
})

export class AppComponent {
  constructor(private devToolsGuard: DevToolsGuardService) { }
}
