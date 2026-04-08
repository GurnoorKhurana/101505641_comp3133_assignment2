import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { EmployeeService, Employee } from '../../services/employee.service';
import { AuthService } from '../../services/auth.service';
import { SalaryFormatPipe } from '../../pipes/salary-format.pipe';
import { EmployeeViewComponent } from '../employee-view/employee-view';
import { EmployeeEditComponent } from '../employee-edit/employee-edit';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
    MatCardModule,
    MatChipsModule,
    MatDialogModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    SalaryFormatPipe
  ],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.scss'
})
export class EmployeeListComponent implements OnInit {
  displayedColumns = ['photo', 'name', 'email', 'department', 'designation', 'salary', 'actions'];
  dataSource = new MatTableDataSource<Employee>();
  loading = true;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private employeeService: EmployeeService,
    public authService: AuthService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.loading = true;
    this.employeeService.getAllEmployees().valueChanges.subscribe({
      next: ({ data }) => {
        this.loading = false;
        this.dataSource.data = (data?.getAllEmployees ?? []) as Employee[];
        setTimeout(() => {
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;
        });
      },
      error: () => {
        this.loading = false;
        this.snackBar.open('Failed to load employees', 'Close', { duration: 3000, panelClass: 'error-snack' });
      }
    });
  }

  viewEmployee(employee: Employee): void {
    this.dialog.open(EmployeeViewComponent, {
      width: '560px',
      data: employee
    });
  }

  editEmployee(employee: Employee): void {
    const ref = this.dialog.open(EmployeeEditComponent, {
      width: '640px',
      data: employee
    });
    ref.afterClosed().subscribe(updated => {
      if (updated) this.loadEmployees();
    });
  }

  deleteEmployee(employee: Employee): void {
    if (!confirm(`Delete ${employee.first_name} ${employee.last_name}?`)) return;

    this.employeeService.deleteEmployee(employee._id).subscribe({
      next: () => {
        this.snackBar.open('Employee deleted successfully', 'Close', { duration: 3000 });
        this.loadEmployees();
      },
      error: (err) => {
        const msg = err.graphQLErrors?.[0]?.message || 'Delete failed';
        this.snackBar.open(msg, 'Close', { duration: 4000, panelClass: 'error-snack' });
      }
    });
  }

  logout(): void {
    this.authService.logout();
  }

  getPhotoUrl(photo: string | undefined): string {
    return photo || 'https://ui-avatars.com/api/?name=Employee&background=3f51b5&color=fff&size=40';
  }
}
