import { Component, OnInit } from '@angular/core';
import { DepartmentService } from '../../services/department-service';
import { Department } from '../../interfaces/department';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-update-department',
  imports: [FormsModule],
  templateUrl: './update-department.html',
  styleUrl: './update-department.css',
})
export class UpdateDepartment implements OnInit {
  dept: Department = { dept_Id: 0, dept_Name: '', dept_Loc: '', dept_Cap: 0 };

  constructor(
    private deptService: DepartmentService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const department = this.deptService.getDepartmentById(id);
    if (department) this.dept = { ...department };
  }

  updateDepartment(): void {
    this.deptService.updateDepartment(this.dept);
    alert('Department updated successfully!');
    this.router.navigate(['/department/get-department']);
  }
}
