import { inject, Injectable } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { LoadingComponent } from './loading.component';

@Injectable({ providedIn: 'root' })

export class LoadingService {
    private readonly modalService = inject(NgbModal);
    private readonly TIMEOUT_MS = 6000;
    private modalRef: NgbModalRef | null = null;
    private activeRequests = 0;
    private timeoutId?: ReturnType<typeof setTimeout>;

    public show(): void {
        this.activeRequests++;
        if (this.modalRef) return; // já existe um aberto

        this.modalRef = this.modalService.open(LoadingComponent, {
            centered: true,
            fullscreen: true,
            windowClass: 'loading-modal',
            backdrop: 'static',
            keyboard: false,
        });

        this.modalRef.result.then(() => this.reset(), () => this.reset());

        this.timeoutId = setTimeout(() => this.close(), this.TIMEOUT_MS);
    }

    public hide(): void {
        this.activeRequests = Math.max(0, this.activeRequests - 1);
        if (this.activeRequests === 0) this.close();
    }

    private close(): void {
        this.modalRef?.close();
        this.reset();
    }

    private reset(): void {
        clearTimeout(this.timeoutId);
        this.activeRequests = 0;
        this.modalRef = null;
    }
}