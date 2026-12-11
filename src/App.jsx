import { useState } from 'react'
import './App.scss'

function App() {

  const [courseList, setcourseList] = useState([]);
  const [newCouse, setnewCouse] = useState("");

  const changeHandel = (event) => {
    setnewCouse(event.target.value);
  }

  const addCourse = () => {

    if (!newCouse.trim())
      return;

    const course = {
      id: crypto.randomUUID(),
      courseName: newCouse,
      isCompleted: false
    };

    // Standart weg, um eine id zu für jede Element hinzufügen und erhöhen ABRT die MIt dem UUID ist in React die sicherste weg, weil es mit Standart ID über INDEX später wird es Problamatisch und ergebt react ein unerwarte Ergebnis. Besonders, wenn  in der Liste eine Elemmt gelöscht woird, kann react die IDs falsch sortieren oder vreschieben!
    // const course = {
    //   id: courseList.length === 0 ? 1 : courseList[courseList.length - 1].id + 1,
    //   courseName: newCouse
    // }

    setcourseList([...courseList, course]);
    setnewCouse("");
  }

  const rmCourse = (courseId) => {
    setcourseList(courseList.filter((course) => courseId !== course.id))
  }

  const completedCourse = (courseId) => {
    const newCourseList = courseList.map((course) => {
      if (course.id === courseId) return { ...course, isCompleted: !course.isCompleted }
      else return course
    })

    setcourseList(newCourseList);
    console.log(newCourseList)
  }

  return (
    <div className='AppContainer'>
      <div className='addCourse'>
        <input type="text" value={newCouse} onChange={changeHandel} />
        <button onClick={addCourse}>add Course</button>
      </div>

      <div className='list'>

        {courseList.map((course) => {
          return (
            <div key={course.id} style={{ backgroundColor: course.isCompleted ? "green" : "orange" }}>
              <h1> {course.courseName}</h1>
              <button onClick={() => rmCourse(course.id)}>X</button>
              <button onClick={() => completedCourse(course.id)}>completed</button>
            </div>
          )
        })}

      </div>
    </div>
  )
}




export default App 
