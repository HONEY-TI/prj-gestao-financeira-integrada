export type DateValue = Date | string | null | undefined;

function parseDate(value: DateValue): Date | null {
  if (!value) {
    return null;
  }

  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }

  // Datas vindas da API podem conter horário e timezone. Para campos de
  // calendário, preservamos o dia do payload em vez de convertê-lo pelo fuso.
  const dateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})(?:$|T)/.exec(value);
  const date = dateOnlyMatch
    ? new Date(Number(dateOnlyMatch[1]), Number(dateOnlyMatch[2]) - 1, Number(dateOnlyMatch[3]))
    : new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDateForDisplay(value: DateValue): string | null {
  const date = parseDate(value);
  return date
    ? `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`
    : null;
}

export function formatDateForInput(value: DateValue): string {
  const date = parseDate(value) ?? new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

/**
 * Formato aceito pelo model binder de DateTime da API.
 * Datas de formulário são enviadas sem horário para evitar conversões de fuso.
 */
export function formatDateForApi(value: DateValue): string | null {
  if (typeof value === 'string') {
    const isoDate = /^(\d{4}-\d{2}-\d{2})/.exec(value)?.[1];
    if (isoDate) {
      return isoDate;
    }
  }

  const date = parseDate(value);
  return date ? formatDateForInput(date) : null;
}

export function formatMonthYearForApi(value: DateValue): string | null {
  const date = formatDateForApi(value);
  return date ? `${date.substring(0, 7)}-01` : null;
}

export function dateFromYear(year: string): Date {
  return new Date(Number(year), 0, 1);
}
