import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DepartmentService } from '../../services/department-service';
import { Department } from '../../interfaces/department';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-department-details',
  imports: [CommonModule],
  templateUrl: './department-details.html',
  styleUrl: './department-details.css',
})
export class DepartmentDetails implements OnInit {
  dept: Department | undefined;

  constructor(private route: ActivatedRoute, private deptService: DepartmentService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.deptService.getDepartments().subscribe({
      next: (data) => (this.dept = data.find(d => d.dept_Id === id)),
    });
  }
}
