import { inject, Injectable, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class DevToolsGuardService {
  private locked = false;
  private ngZone = inject(NgZone);
  private router = inject(Router);
  private readonly DEVTOOLS_THRESHOLD = 160;
  private readonly DETECTION_INTERVAL = 500;
  private readonly PAGE_RELOAD: number = 10000;
  private readonly DETECT_DEBBUGER: number = 1000;
  private readonly DETECT_DEBUGGER_END_START: number = 50;

  constructor() {
    if (environment.enableDevToolsGuard) this.initDetection();
  }

  private initDetection(): void {
    this.detectByResize();
    this.detectLoop();
    this.detectDebugger();
    this.blockRightClick();
    this.blockShortcuts();
    this.detectConsoleUsage();
    this.blockConsole();
  }

  private detectLoop(): void {
    this.ngZone.runOutsideAngular(() => {
      setInterval(() => {
        if (this.locked) return;

        const widthDiff = window.outerWidth - window.innerWidth;
        const heightDiff = window.outerHeight - window.innerHeight;

        const devtoolsOpen =
          widthDiff > this.DEVTOOLS_THRESHOLD || heightDiff > this.DEVTOOLS_THRESHOLD;

        if (devtoolsOpen) {
          this.lock();
        }
      }, this.DETECTION_INTERVAL);
    });
  }

  private detectByResize(): void {
    window.addEventListener('resize', () => {
      if (this.locked) return;
      const widthDiff = window.outerWidth - window.innerWidth;
      const heightDiff = window.outerHeight - window.innerHeight;

      if (widthDiff > this.DEVTOOLS_THRESHOLD || heightDiff > this.DEVTOOLS_THRESHOLD) {
        this.lock();
      }
    });
  }

  private blockShortcuts(): void {
    document.addEventListener(
      'keydown',
      (e: KeyboardEvent) => {
        if (this.locked) return;

        const key = e.key.toUpperCase();

        if (
          // ===== DEVTOOLS =====
          key === 'F12' ||
          (e.ctrlKey && e.shiftKey && key === 'I') ||
          (e.ctrlKey && e.shiftKey && key === 'J') ||
          (e.ctrlKey && e.shiftKey && key === 'C') ||
          (e.ctrlKey && key === 'I') ||
          (e.ctrlKey && key === 'J') ||
          (e.ctrlKey && key === 'C') ||
          // ===== MAC =====
          (e.metaKey && e.altKey && key === 'I') ||
          (e.metaKey && e.altKey && key === 'J') ||
          (e.metaKey && e.altKey && key === 'C') ||
          // ===== VER CÓDIGO-FONTE =====
          (e.ctrlKey && key === 'U') ||
          (e.metaKey && key === 'U') ||
          // ===== SALVAR PÁGINA =====
          (e.ctrlKey && key === 'S') ||
          (e.metaKey && key === 'S') ||
          // ===== NOVA ABA =====
          (e.ctrlKey && e.shiftKey && key === 'T') ||
          (e.metaKey && e.shiftKey && key === 'T') ||
          (e.ctrlKey && key === 'T') ||
          (e.metaKey && key === 'T') ||
          // ===== NOVA JANELA =====
          (e.ctrlKey && e.shiftKey && key === 'N') ||
          (e.metaKey && e.shiftKey && key === 'N') ||
          (e.ctrlKey && key === 'N') ||
          (e.metaKey && key === 'N')
        ) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();

          this.lock();
          return;
        }
      },
      true,
    );
  }

  private detectConsoleUsage(): void {
    const originalLog = console.log;

    console.log = (...args: any[]) => {
      if (this.locked) {
        originalLog.apply(console, args);
        return;
      }

      this.lock();
      originalLog.apply(console, args);
    };
  }

  private detectDebugger(): void {
    this.ngZone.runOutsideAngular(() => {
      setInterval(() => {
        if (this.locked) return;

        const start = performance.now();

        debugger;

        const end = performance.now();

        if (end - start > this.DETECT_DEBUGGER_END_START) {
          this.lock();
        }
      }, this.DETECT_DEBBUGER);
    });
  }

  private lock(): void {
    if (this.locked) return;

    this.locked = true;

    this.router.navigateByUrl('/blocked');

    this.showOverlay();

    this.startReloadLoop();

    setTimeout(() => {
      debugger;
    }, 0);
  }

  private blockConsole(): void {
    const noop = () => { };

    console.log = noop;
    console.warn = noop;
    console.error = noop;
    console.info = noop;
    console.debug = noop;
  }

  private blockRightClick(): void {
    document.addEventListener('contextmenu', (e: MouseEvent) => {
      e.preventDefault();
      return;
    });
  }

  private startReloadLoop() {
    setInterval(() => {
      location.reload();
    }, this.PAGE_RELOAD);
  }

  private showOverlay(): void {
    if (document.getElementById('devtools-overlay')) {
      return;
    }

    const overlay = document.createElement('div');
    overlay.id = 'devtools-overlay';

    Object.assign(overlay.style, {
      position: 'fixed',
      inset: 0,
      top: '0',
      left: '0',
      width: '100vw',
      height: '100vh',
      background: 'rgba(0, 0, 0, 0.18)',
      backdropFilter: 'blur(20px)',
      zIndex: '2147483647',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      fontSize: '24px',
      fontWeight: 'bold',
      userSelect: 'none',
      pointerEvents: 'all',
    });

    overlay.innerHTML = 'Acesso bloqueado';
    document.body.appendChild(overlay);
  }
}
