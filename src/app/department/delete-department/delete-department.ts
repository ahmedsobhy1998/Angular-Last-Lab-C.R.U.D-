import { Component, OnInit } from '@angular/core';
import { DepartmentService } from '../../services/department-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-delete-department',
  imports: [FormsModule, CommonModule],
  templateUrl: './delete-department.html',
  styleUrl: './delete-department.css',
})
export class DeleteDepartment implements OnInit {
  deptId: number = 0;

  constructor(
    private deptService: DepartmentService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.deptId = id;
  }

  deleteDepartment(): void {
    this.deptService.deleteDepartment(this.deptId);
    alert(`Department with ID ${this.deptId} deleted successfully!`);
    this.router.navigate(['/department/get-department']);
  }
}
