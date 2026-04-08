import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { Employee } from '../../services/employee.service';
import { SalaryFormatPipe } from '../../pipes/salary-format.pipe';

@Component({
  selector: 'app-employee-view',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatDividerModule,
    SalaryFormatPipe
  ],
  templateUrl: './employee-view.html',
  styleUrl: './employee-view.scss'
})
export class EmployeeViewComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA) public employee: Employee,
    private dialogRef: MatDialogRef<EmployeeViewComponent>
  ) {}

  close(): void {
    this.dialogRef.close();
  }

  getPhotoUrl(photo: string | undefined): string {
    return photo || `https://ui-avatars.com/api/?name=${this.employee.first_name}+${this.employee.last_name}&background=3f51b5&color=fff&size=120`;
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-CA', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  }
}
