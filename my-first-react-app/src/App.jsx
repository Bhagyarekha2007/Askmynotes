import StudentCard from "./components/StudentCard";

function App() {
  const students = [
    {
      name: "BHAGYA",
      course: "CSE",
      year: 2,
      skill: "React",
    },
    {
      name: "AMULYA",
      course: "CSE",
      year: 2,
      skill: "Python",
    },
    {
      name: "ASHU",
      course: "CSE",
      year: 2,
      skill: "Java",
    },
  ];

  return (
    <div>
      <h1>College Portal</h1>

      <StudentCard students={students} />
    </div>
  );
}

export default App;