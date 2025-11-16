import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Notfound } from './notfound/notfound';
import { Crud } from './crud/crud';
import { Department } from './department/department';
import { GetDepartment } from './department/get-department/get-department';
import { AddDepartment } from './department/add-department/add-department';
import { DeleteDepartment } from './department/delete-department/delete-department';
import { UpdateDepartment } from './department/update-department/update-department';
import { DepartmentDetails } from './department/department-details/department-details';
import { GetStudent } from './student/get-student/get-student';
import { AddStudent } from './student/add-student/add-student';
import { UpdateStudent } from './student/update-student/update-student';
import { Student } from './student/student';
import { DeleteStudent } from './student/delete-student/delete-student';
import { StudentDetails } from './student/student-details/student-details';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home, title: 'Home' },
    { path: 'crud', component: Crud, title: 'C.R.U.D' },
    {
        path: 'department', component: Department, title: 'Departments',
        children: [
            { path: '', redirectTo: 'get-department', pathMatch: 'full' },
            { path: 'get-department', component: GetDepartment, title: 'Get Departments' },
            { path: 'add-department', component: AddDepartment, title: 'Add Department' },
            { path: 'update/:id', component: UpdateDepartment, title: 'Update Department' },
            { path: 'delete/:id', component: DeleteDepartment, title: 'Delete Department' },
            { path: 'details/:id', component: DepartmentDetails, title: 'Department Details' },
            { path: '**', component: GetDepartment, title: 'Not Found' }
        ]
    },
    {
        path: 'student', component: Student, title: 'Students',
        children: [
            { path: '', redirectTo: 'get-student', pathMatch: 'full' },
            { path: 'get-student', component: GetStudent, title: 'Get Students' },
            { path: 'add-student', component: AddStudent, title: 'Add Student' },
            { path: 'update/:id', component: UpdateStudent, title: 'Update Student' },
            { path: 'delete/:id', component: DeleteStudent, title: 'Delete Student' },
            { path: 'details/:id', component: StudentDetails, title: 'Student Details' },
            { path: '**', component: GetStudent, title: 'Not Found' }
        ]
    }

    ,
    { path: '**', component: Notfound, title: 'Not Found' }
]
