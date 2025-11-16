import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student-service';
@Component({
  selector: 'app-delete-student',
  imports: [CommonModule],
  templateUrl: './delete-student.html',
  styleUrl: './delete-student.css',
})
export class DeleteStudent implements OnInit {

  studentId: number = 0;

  constructor(
    private studentService: StudentService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.studentId = id;
  }

  deleteStudent(): void {
    this.studentService.deleteStudent(this.studentId);
    alert(`Student with ID ${this.studentId} deleted successfully!`);
    this.router.navigate(['/student/get-student']);
  }

}
