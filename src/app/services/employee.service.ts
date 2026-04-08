import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import {
  GET_ALL_EMPLOYEES,
  GET_EMPLOYEE_BY_ID,
  SEARCH_EMPLOYEES,
  ADD_EMPLOYEE,
  UPDATE_EMPLOYEE,
  DELETE_EMPLOYEE
} from '../graphql/queries';

export interface Employee {
  _id: string;
  first_name: string;
  last_name: string;
  email: string;
  gender: string;
  designation: string;
  salary: number;
  date_of_joining: string;
  department: string;
  employee_photo?: string;
  created_at?: string;
  updated_at?: string;
}

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  constructor(private apollo: Apollo) {}

  getAllEmployees() {
    return this.apollo.watchQuery<{ getAllEmployees: Employee[] }>({
      query: GET_ALL_EMPLOYEES,
      fetchPolicy: 'network-only'
    });
  }

  getEmployeeById(eid: string) {
    return this.apollo.query<{ searchEmployeeById: Employee }>({
      query: GET_EMPLOYEE_BY_ID,
      variables: { eid },
      fetchPolicy: 'no-cache'
    });
  }

  searchEmployees(designation?: string, department?: string) {
    return this.apollo.query<{ searchByDesignationOrDepartment: Employee[] }>({
      query: SEARCH_EMPLOYEES,
      variables: { designation, department },
      fetchPolicy: 'no-cache'
    });
  }

  addEmployee(employee: Omit<Employee, '_id' | 'created_at' | 'updated_at'>) {
    return this.apollo.mutate<{ addEmployee: Employee }>({
      mutation: ADD_EMPLOYEE,
      variables: employee,
      refetchQueries: [{ query: GET_ALL_EMPLOYEES }]
    });
  }

  updateEmployee(eid: string, updates: Partial<Omit<Employee, '_id'>>) {
    return this.apollo.mutate<{ updateEmployee: Employee }>({
      mutation: UPDATE_EMPLOYEE,
      variables: { eid, ...updates },
      refetchQueries: [{ query: GET_ALL_EMPLOYEES }]
    });
  }

  deleteEmployee(eid: string) {
    return this.apollo.mutate<{ deleteEmployee: { success: boolean; message: string } }>({
      mutation: DELETE_EMPLOYEE,
      variables: { eid },
      refetchQueries: [{ query: GET_ALL_EMPLOYEES }]
    });
  }
}
