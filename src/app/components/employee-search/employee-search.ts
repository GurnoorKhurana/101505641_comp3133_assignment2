import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { EmployeeService, Employee } from '../../services/employee.service';
import { AuthService } from '../../services/auth.service';
import { SalaryFormatPipe } from '../../pipes/salary-format.pipe';
import { EmployeeViewComponent } from '../employee-view/employee-view';
import { EmployeeEditComponent } from '../employee-edit/employee-edit';

@Component({
  selector: 'app-employee-search',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatToolbarModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatTableModule,
    MatChipsModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatDialogModule,
    MatDividerModule,
    SalaryFormatPipe
  ],
  templateUrl: './employee-search.html',
  styleUrl: './employee-search.scss'
})
export class EmployeeSearchComponent {
  searchForm: FormGroup;
  dataSource = new MatTableDataSource<Employee>();
  displayedColumns = ['photo', 'name', 'email', 'department', 'designation', 'salary', 'actions'];
  loading = false;
  searched = false;

  departments = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Design', 'Legal'];

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    public authService: AuthService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {
    this.searchForm = this.fb.group({
      department: [''],
      designation: ['']
    });
  }

  onSearch(): void {
    const { department, designation } = this.searchForm.value;

    if (!department && !designation) {
      this.snackBar.open('Enter a department or designation to search', 'Close', { duration: 3000 });
      return;
    }

    this.loading = true;
    this.searched = true;

    this.employeeService.searchEmployees(
      designation || undefined,
      department || undefined
    ).subscribe({
      next: ({ data }) => {
        this.loading = false;
        this.dataSource.data = (data?.searchByDesignationOrDepartment ?? []) as Employee[];
        if (this.dataSource.data.length === 0) {
          this.snackBar.open('No employees found matching your search', 'Close', { duration: 3000 });
        }
      },
      error: (err) => {
        this.loading = false;
        const msg = err.graphQLErrors?.[0]?.message || 'Search failed';
        this.snackBar.open(msg, 'Close', { duration: 4000, panelClass: 'error-snack' });
      }
    });
  }

  clearSearch(): void {
    this.searchForm.reset();
    this.dataSource.data = [];
    this.searched = false;
  }

  viewEmployee(employee: Employee): void {
    this.dialog.open(EmployeeViewComponent, { width: '560px', data: employee });
  }

  editEmployee(employee: Employee): void {
    this.dialog.open(EmployeeEditComponent, { width: '640px', data: employee });
  }

  getPhotoUrl(photo: string | undefined): string {
    return photo || 'https://ui-avatars.com/api/?name=Employee&background=3f51b5&color=fff&size=40';
  }

  logout(): void { this.authService.logout(); }
}
