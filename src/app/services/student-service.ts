import { Injectable } from '@angular/core';
import { Student } from '../interfaces/student';
@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private students: Student[] = [
    { id: 1, firstName: 'Ahmed', age: 22, major: 'Computer Science', isActive: true },
    { id: 2, firstName: 'Sara', age: 20, major: 'Information Systems', isActive: false },
    { id: 3, firstName: 'Omar', age: 25, major: 'Software Engineering', isActive: true },
    { id: 4, firstName: 'Laila', age: 25, major: 'Business Administration', isActive: true },
    { id: 5, firstName: 'Karim', age: 25, major: 'Electrical Engineering', isActive: false },
    { id: 6, firstName: 'Mona', age: 25, major: 'Mechanical Engineering', isActive: true },
    { id: 7, firstName: 'Youssef', age: 25, major: 'Civil Engineering', isActive: true },
    { id: 8, firstName: 'Nour', age: 25, major: 'Finance', isActive: true },
    { id: 9, firstName: 'Tamer', age: 25, major: 'Marketing', isActive: false },
  ];

  getStudents(): Student[] {
    return this.students;
  }

  getStudentById(id: number): Student | undefined {
    return this.students.find(s => s.id === id);
  }

  addStudent(student: Student): void {
    this.students.push(student);
  }

  updateStudent(updatedStudent: Student): void {
    const index = this.students.findIndex(s => s.id === updatedStudent.id);
    if (index !== -1) this.students[index] = updatedStudent;
  }

  deleteStudent(id: number): void {
    this.students = this.students.filter(s => s.id !== id);
  }
}
