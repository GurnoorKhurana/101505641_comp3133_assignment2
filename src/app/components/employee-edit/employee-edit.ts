import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { EmployeeService, Employee } from '../../services/employee.service';

@Component({
  selector: 'app-employee-edit',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatDividerModule
  ],
  templateUrl: './employee-edit.html',
  styleUrl: './employee-edit.scss'
})
export class EmployeeEditComponent implements OnInit {
  form: FormGroup;
  loading = false;
  photoPreview: string | null = null;
  photoBase64: string | null = null;

  genders = ['Male', 'Female', 'Other'];
  departments = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Design', 'Legal'];

  constructor(
    @Inject(MAT_DIALOG_DATA) public employee: Employee,
    private dialogRef: MatDialogRef<EmployeeEditComponent>,
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      first_name: ['', [Validators.required, Validators.minLength(2)]],
      last_name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      gender: ['', Validators.required],
      designation: ['', Validators.required],
      salary: ['', [Validators.required, Validators.min(1000)]],
      date_of_joining: ['', Validators.required],
      department: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    const emp = this.employee;
    this.form.patchValue({
      first_name: emp.first_name,
      last_name: emp.last_name,
      email: emp.email,
      gender: emp.gender,
      designation: emp.designation,
      salary: emp.salary,
      date_of_joining: new Date(parseInt(emp.date_of_joining)),
      department: emp.department
    });
    this.photoPreview = emp.employee_photo || null;
  }

  onFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      this.snackBar.open('Please select a valid image file', 'Close', { duration: 3000 });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      this.photoPreview = reader.result as string;
      this.photoBase64 = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  removePhoto(): void {
    this.photoPreview = null;
    this.photoBase64 = null;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    const raw = this.form.value;
    const date = new Date(raw.date_of_joining);
    const dateStr = date.toISOString().split('T')[0];

    const updates: any = {
      ...raw,
      salary: parseFloat(raw.salary),
      date_of_joining: dateStr
    };

    if (this.photoBase64) {
      updates.employee_photo = this.photoBase64;
    }

    this.employeeService.updateEmployee(this.employee._id, updates).subscribe({
      next: () => {
        this.loading = false;
        this.snackBar.open('Employee updated successfully!', 'Close', { duration: 3000 });
        this.dialogRef.close(true);
      },
      error: (err) => {
        this.loading = false;
        const msg = err.graphQLErrors?.[0]?.message || err.message || 'Update failed';
        this.snackBar.open(msg, 'Close', { duration: 4000, panelClass: 'error-snack' });
      }
    });
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  getPhotoUrl(): string {
    return this.photoPreview ||
      `https://ui-avatars.com/api/?name=${this.employee.first_name}+${this.employee.last_name}&background=3f51b5&color=fff&size=120`;
  }
}
