import './index.css'
import Studentcard from './studentcard'

  const students = [
  { name: "Ahmed Khan", age: 20, course: "Mechanical Engineering" },
  { name: "Fatima Ali", age: 17, course: "Chemical Engineering" },
  { name: "Usman Malik", age: 21, course: "Software Engineering" },
  { name: "Ayesha Siddiqui", age: 16, course: "Dyeing and Printing" },
  { name: "Zain Raza", age: 18, course: "Mechanical Engineering" },
  { name: "Sara Qureshi", age: 15, course: "Software Engineering" },
  { name: "Bilal Ahmed", age: 19, course: "Chemical Engineering" },
  { name: "Hina Nawaz", age: 17, course: "Dyeing and Printing" },
  { name: "Omar Shah", age: 22, course: "Mechanical Engineering" },
  { name: "Mariam Khan", age: 16, course: "Software Engineering" }
];
export default function App() {
  return (
    <div className="card-parent">
      {students.map((student, i) => (
        <Studentcard key={i} data={student} />
      ))}
    </div>
  );
}