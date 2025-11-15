import React from "react";
function CourseCard({course}){
    const handleEnroll=()=>{
        console.log(`Enrolled in ${course.title}`);
    };

    return(
        <div className="course-card">
            <h2>{course.title}</h2>
            <p>{course.description}</p>
            <button onClick={handleEnroll}>Enroll Now</button>
        </div>
    );
}

export default CourseCard;