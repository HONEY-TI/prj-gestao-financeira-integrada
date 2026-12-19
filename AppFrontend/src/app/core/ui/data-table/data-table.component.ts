import {
  ChangeDetectorRef,
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  inject,
} from '@angular/core';
import { JQueryService } from '../../../shared/ultils';

export type DataTableId = string | number;
export interface DataTableRow { id?: DataTableId; tipoCategoria?: string; descricao?: string; data?: string; valor?: string; categoria?: string; dataVencimento?: string; }

@Component({
  selector: 'app-data-table',
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.scss'],
  standalone: false,
})
export class DataTableComponent implements OnInit, OnChanges {
  protected readonly Number = Number;
  protected readonly String = String;
  cellValue(row: DataTableRow, key: string): string | number | undefined {
    return row[key as keyof DataTableRow] as string | number | undefined;
  }
  private readonly changeDetectorRef = inject(ChangeDetectorRef);
  private readonly jqueryService = inject(JQueryService);

  @Input() editAction: (id: DataTableId, category: string) => void = () => {};
  @Input() deleteAction: (id: DataTableId, category: string) => void = () => {};
  @Input() columns: { title: string; data: string }[] = [];
  @Input() data: DataTableRow[] = [];
  row: DataTableRow = {};
  readonly pageSizeOptions = [5, 10, 25, 50, -1];
  pageSize = 5;
  currentPage = 1;
  searchTerm = '';

  ngOnInit(): void {
    this.jqueryService.initializeDataTables();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] && !changes['data'].firstChange) {
      this.rerender();
    }
  }

  rerender(): void {
    this.data = [...this.data];
    this.ensureCurrentPage();
    this.changeDetectorRef.detectChanges();
  }

  get filteredData(): DataTableRow[] {
    const term = this.searchTerm.trim().toLocaleLowerCase();
    if (!term) {
      return this.data;
    }

    return this.data.filter((item) =>
      this.columns.some((column) =>
        String(this.cellValue(item, column.data) ?? '')
          .toLocaleLowerCase()
          .includes(term),
      ),
    );
  }

  get totalPages(): number {
    if (this.pageSize === -1) {
      return 1;
    }

    return Math.max(1, Math.ceil(this.filteredData.length / this.pageSize));
  }

  get paginatedData(): DataTableRow[] {
    if (this.pageSize === -1) {
      return this.filteredData;
    }

    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredData.slice(start, start + this.pageSize);
  }

  get firstRecord(): number {
    return this.filteredData.length === 0 ? 0 : (this.currentPage - 1) * this.pageSize + 1;
  }

  get lastRecord(): number {
    if (this.filteredData.length === 0) {
      return 0;
    }

    return this.pageSize === -1
      ? this.filteredData.length
      : Math.min(this.currentPage * this.pageSize, this.filteredData.length);
  }

  onSearch(term: string): void {
    this.searchTerm = term;
    this.currentPage = 1;
  }

  onPageSizeChange(value: string): void {
    this.pageSize = Number(value);
    this.currentPage = 1;
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  private ensureCurrentPage(): void {
    this.currentPage = Math.min(this.currentPage, this.totalPages);
  }

  loadData(newData: DataTableRow[]) {
    this.data = [...newData];
    this.currentPage = 1;
    this.changeDetectorRef.detectChanges();
  }

  handleAction(action: string, id: DataTableId, _row: DataTableRow, tipoCategoria: string) {
    this.row = _row;
    if (action === 'edit') {
      this.editAction(id, tipoCategoria);
    } else if (action === 'delete') {
      this.deleteAction(id, tipoCategoria);
    }
  }
}
