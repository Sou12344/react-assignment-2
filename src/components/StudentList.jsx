import { useState } from "react";
import StudentCard from "./StudentCard";

function StudentList({ students }) {
  const [sortOrder, setSortOrder] = useState("default");

  const sortedStudents = [...students].sort((a, b) => {
    if (sortOrder === "high-to-low") {
      return b.cgpa - a.cgpa;
    }
    if (sortOrder === "low-to-high") {
      return a.cgpa - b.cgpa;
    }
    return 0;
  });

  return (
    <main className="student-list-section">
      <div className="sort-bar">
        <label htmlFor="cgpa-sort">
          <strong>Sort by CGPA:</strong>
        </label>
        <select
          id="cgpa-sort"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="sort-select"
        >
          <option value="default">Default Order</option>
          <option value="high-to-low">CGPA: High to Low</option>
          <option value="low-to-high">CGPA: Low to High</option>
        </select>
      </div>

      <div className="student-grid">
        {sortedStudents.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </main>
  );
}

export default StudentList;