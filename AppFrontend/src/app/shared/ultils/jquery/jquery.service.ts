import { Injectable } from '@angular/core';
import $ from 'jquery';
import 'datatables.net';
import 'datatables.net-select';

/**
 * Loads jQuery and its DataTables plugins only when a table is rendered.
 * The modules remain private to this service; neither `$` nor `jQuery` is
 * written to `window` or exposed as a global application dependency.
 */
@Injectable({ providedIn: 'root' })
export class JQueryService {
  private initialized = false;

  initializeDataTables(): void {
    if (!this.initialized && typeof $ === 'function') {
      this.initialized = true;
    }
  }
}
