import React,{useState} from "react";
import CourseList from "./CourseList";
import './App.css';

function App(){
  const [courses,setCourses]=useState([
    {id:1,title:'Intoduction To Java Script',description:'Learn Java Script'},
    {id:2,title:'Intoduction To React',description:'Learn React'},
    {id:3,title:'Intoduction To HTML',description:'Learn HTML'}
  ]);
  return(
    <div className="App">
      <header className="header">
        <h1>Coding Learning Website</h1>
      </header>
      <CourseList courses={courses}/>
      <footer className="footer">
        <p>&copy; 2024 coding learning website</p>
      </footer>
    </div>
  );
}

export default App;