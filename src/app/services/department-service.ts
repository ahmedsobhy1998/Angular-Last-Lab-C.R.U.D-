import { Injectable } from '@angular/core';
import { Department } from '../interfaces/department';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DepartmentService {
  private departments: Department[] = [
    { dept_Id: 1, dept_Name: 'Computer Science', dept_Loc: 'Mansoura', dept_Cap: 50 },
    { dept_Id: 2, dept_Name: 'Information Systems', dept_Loc: 'Smart Village', dept_Cap: 100 },
    { dept_Id: 3, dept_Name: 'Software Engineering', dept_Loc: 'Mounofiya', dept_Cap: 25 },
    { dept_Id: 4, dept_Name: 'Business Administration', dept_Loc: 'Minya', dept_Cap: 35 },
    { dept_Id: 5, dept_Name: 'Electrical Engineering', dept_Loc: 'Tanta', dept_Cap: 70 },
    { dept_Id: 6, dept_Name: 'Mechanical Engineering', dept_Loc: 'Assuit', dept_Cap: 45 },
    { dept_Id: 7, dept_Name: 'Civil Engineering', dept_Loc: 'Port Saed', dept_Cap: 200 },
    { dept_Id: 8, dept_Name: 'Finance', dept_Loc: 'Giza', dept_Cap: 120 },
  ];

  private departmentsSubject = new BehaviorSubject<Department[]>(this.departments);
  departments$ = this.departmentsSubject.asObservable();

  getDepartments(): Observable<Department[]> {
    return this.departments$;
  }

  getDepartmentById(id: number): Department | undefined {
    return this.departments.find(d => d.dept_Id === id);
  }

  addDepartment(dept: Department): void {
    this.departments.push(dept);
    this.departmentsSubject.next(this.departments);
  }

  updateDepartment(updatedDept: Department): void {
    const index = this.departments.findIndex(d => d.dept_Id === updatedDept.dept_Id);
    if (index !== -1) {
      this.departments[index] = updatedDept;
      this.departmentsSubject.next(this.departments);
    }
  }

  deleteDepartment(id: number): void {
    this.departments = this.departments.filter(d => d.dept_Id !== id);
    this.departmentsSubject.next(this.departments);
  }
}
