import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../interfaces/student';
import { StudentService } from '../../services/student-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-student',
  imports: [FormsModule],
  templateUrl: './add-student.html',
  styleUrl: './add-student.css',
})
export class AddStudent {
 newStudent: Student = { id: 0, firstName: '', age: 0, major: '', isActive: false };

  constructor(private studentService: StudentService, private router: Router) {}

  addStudent(): void {
    this.studentService.addStudent(this.newStudent);
    alert('Student added successfully!');
    this.router.navigate(['/student/get-student']);
  }
}
