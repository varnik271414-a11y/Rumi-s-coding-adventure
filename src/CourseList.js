import React from 'react';
import CourseCard from './CoursecCard';
import './App.css';

function CourseList({courses}){
    return(
        <div className="course-list">
            {courses.map(course =>(
                <div key={course.id} className={`course-container course-${course.id}`}>
                    <CourseCard course={course}/>
                </div>
            ))}
        </div>
    );
}

export default CourseList;