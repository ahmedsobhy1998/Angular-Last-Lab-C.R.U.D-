import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../interfaces/student';
import { StudentService } from '../../services/student-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-update-student',
  imports: [FormsModule, CommonModule],
  templateUrl: './update-student.html',
  styleUrl: './update-student.css',
})
export class UpdateStudent implements OnInit {
 student: Student = { id: 0, firstName: '', age: 0, major: '', isActive: false };

  constructor(
    private studentService: StudentService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const existingStudent = this.studentService.getStudentById(id);

    if (existingStudent) {
      this.student.id = existingStudent.id;
      this.student.firstName = existingStudent.firstName;
      this.student.age = existingStudent.age;
      this.student.major = existingStudent.major;
      this.student.isActive = existingStudent.isActive;
    }
  }

  updateStudent(): void {
    this.studentService.updateStudent(this.student);
    alert('Student updated successfully!');
    this.router.navigate(['/student/get-student']);
  }
}
