import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'salaryFormat', standalone: true })
export class SalaryFormatPipe implements PipeTransform {
  transform(value: number): string {
    if (value == null) return '';
    return new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' }).format(value);
  }
}
