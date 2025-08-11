import { Component, } from '@angular/core';
import { CourseList } from './course-list/course-list';
import { CourseDetail } from './course-detail/course-detail';
import { Course } from './models/courses.models';

@Component({
  selector: 'app-root',
  imports: [CourseList, CourseDetail],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'EduLearn';

  courses: Course[] = [
    { id: 1, title: 'Angular Basics', instructor: 'Ayush Rana', duration: '4 weeks', description: 'Learn Angular' },
    { id: 2, title: 'React Essentials', instructor: 'Shivam Raul', duration: '6 weeks', description: 'Learn React' },
    { id: 3, title: 'Vue for Beginners', instructor: 'Mainak Mondal', duration: '5 weeks', description: 'Learn Vue' }
  ];

  selectedCourse: Course | null = null;

  onCourseSelected(course: Course) {
    this.selectedCourse = course;
  }
}
