import { studentsData } from "./data/studentsData";
import Header from "./components/Header";
import StudentList from "./components/StudentList";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <Header totalStudents={studentsData.length} />
      <StudentList students={studentsData} />
      <Footer portalName="Student Information Management Portal" />
    </div>
  );
}

export default App;