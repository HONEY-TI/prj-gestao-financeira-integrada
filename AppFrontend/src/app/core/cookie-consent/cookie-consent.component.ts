import { Component, signal } from '@angular/core';

const COOKIE_CONSENT_STORAGE_KEY = 'dev-persona-ai.cookie-consent.accepted';

@Component({
  selector: 'app-cookie-consent',
  templateUrl: './cookie-consent.component.html',
  styleUrls: ['./cookie-consent.component.scss'],
  standalone: true,
})
export class CookieConsentComponent {
  protected readonly visible = signal(!this.isAccepted());

  protected accept(): void {
    this.storeAcceptance();
    this.visible.set(false);
  }

  private isAccepted(): boolean {
    try {
      return localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  }

  private storeAcceptance(): void {
    try {
      localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, 'true');
    } catch {
      this.visible.set(false);
    }
  }
}
