import { Component, OnInit } from '@angular/core';
import { RouterModule, Router, RouterLink } from '@angular/router';
import { Student } from '../../interfaces/student';
import { StudentService } from '../../services/student-service';


@Component({
  selector: 'app-get-student',
  imports: [RouterLink],
  templateUrl: './get-student.html',
  styleUrl: './get-student.css',
})
export class GetStudent implements OnInit {

  students: Student[] = [];

  constructor(private studentService: StudentService, private router: Router) { }

  ngOnInit(): void {
    this.students = this.studentService.getStudents();
  }

  showDetails(student: Student) {
    this.router.navigate(['/student/details', student.id]);
  }


}
