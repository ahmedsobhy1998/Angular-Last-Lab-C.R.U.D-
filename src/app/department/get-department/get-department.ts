import { Component, OnInit } from '@angular/core';
import { DepartmentService } from '../../services/department-service';
import { Department } from '../../interfaces/department';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-get-department',
  imports: [RouterModule],
  templateUrl: './get-department.html',
  styleUrl: './get-department.css',
})
export class GetDepartment implements OnInit {
  departments: Department[] = [];

  constructor(private deptService: DepartmentService, private router: Router) {}

  ngOnInit(): void {
    this.deptService.getDepartments().subscribe({
      next: (data) => (this.departments = data),
    });
  }

  showDetails(dept: Department) {
    this.router.navigate(['/department/details', dept.dept_Id]);
  }
}
