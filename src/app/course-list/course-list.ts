import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Course } from '../models/courses.models';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-course-list',
  imports: [CommonModule],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css'
})
export class CourseList {
@Input() courses: Course[] = [];

//Emits selected Course list
@Output() selectedCourse = new EventEmitter<Course>();

//For Highlighting currently hovered or focused item
selectedId: number | null = null;

onViewDetails(course:Course){
  //Emit the selection(Event Binding)
  this.selectedCourse.emit(course);
  this.selectedId = course.id;
}
}
