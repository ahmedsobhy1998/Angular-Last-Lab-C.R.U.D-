import { Component } from '@angular/core';
import { Department } from '../../interfaces/department';
import { DepartmentService } from '../../services/department-service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-department',
  imports: [FormsModule],
  templateUrl: './add-department.html',
  styleUrl: './add-department.css',
})
export class AddDepartment {
  newDept: Department = { dept_Id: 0, dept_Name: '', dept_Loc: '', dept_Cap: 0 };

  constructor(private deptService: DepartmentService, private router: Router) {}

  addDepartment(): void {
    const dept: Department = {
      dept_Id: this.newDept.dept_Id,
      dept_Name: this.newDept.dept_Name,
      dept_Loc: this.newDept.dept_Loc,
      dept_Cap: this.newDept.dept_Cap,
    };

    this.deptService.addDepartment(dept);
    alert('Department added successfully!');
    this.router.navigate(['/department/get-department']);
  }
}
