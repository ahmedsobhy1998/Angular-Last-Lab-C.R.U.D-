import { Component } from '@angular/core';
import { Student } from '../interfaces/student';
import { FormsModule } from '@angular/forms';
import { SearchPipe } from '../pipes/search-pipe';

@Component({
  selector: 'app-crud',
  imports: [FormsModule, SearchPipe],
  templateUrl: './crud.html',
  styleUrl: './crud.css',
})
export class Crud {
  students: Student[] = [
    { id: 1, firstName: 'Ahmed', age: 21, major: 'Computer Science', isActive: true },
    { id: 2, firstName: 'Sara', age: 22, major: 'Information Systems', isActive: false },
    { id: 3, firstName: 'Omar', age: 20, major: 'Software Engineering', isActive: true },
    { id: 4, firstName: 'Laila', age: 23, major: 'Business Administration', isActive: true },
    { id: 5, firstName: 'Karim', age: 24, major: 'Electrical Engineering', isActive: false },
    { id: 6, firstName: 'Mona', age: 21, major: 'Mechanical Engineering', isActive: true },
    { id: 7, firstName: 'Youssef', age: 22, major: 'Civil Engineering', isActive: true },
    { id: 8, firstName: 'Nour', age: 20, major: 'Finance', isActive: false },
    { id: 9, firstName: 'Tamer', age: 23, major: 'Marketing', isActive: true },
    { id: 10, firstName: 'Salma', age: 21, major: 'Graphic Design', isActive: true }
  ];

  newStudent: Student = { id: 0, firstName: '', age: 0, major: '', isActive: false };
  isEditing = false;
  editId = 0;
  searchText: string = '';

  // Add
  addStudent() {
    let nextId = 1;
    if (this.students.length > 0) {
      nextId = this.students[this.students.length - 1].id + 1;
    }
    this.newStudent.id = nextId;
    this.students.push(this.newStudent);

    this.newStudent = { id: 0, firstName: '', age: 0, major: '', isActive: false };
  }

  // Edit
  editStudent(student: Student) {
    this.newStudent.id = student.id;
    this.newStudent.firstName = student.firstName;
    this.newStudent.age = student.age;
    this.newStudent.major = student.major;
    this.newStudent.isActive = student.isActive;

    this.isEditing = true;
    this.editId = student.id;
  }

  // Update 
  updateStudent() {
    for (let i = 0; i < this.students.length; i++) {
      if (this.students[i].id === this.editId) {
        this.students[i] = {
          id: this.newStudent.id,
          firstName: this.newStudent.firstName,
          age: this.newStudent.age,
          major: this.newStudent.major,
          isActive: this.newStudent.isActive
        };
      }
    }

    this.cancelEdit();
  }

  // Delete 
  deleteStudent(id: number) {
    for (let i = 0; i < this.students.length; i++) {
      if (this.students[i].id === id) {
        this.students.splice(i, 1);
        break;
      }
    }
  }

  // Cancel editing
  cancelEdit() {
    this.newStudent = { id: 0, firstName: '', age: 0, major: '', isActive: false };
    this.isEditing = false;
    this.editId = 0;
  }
}