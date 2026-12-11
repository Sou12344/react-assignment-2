function StudentCard({ student }) {
  return (
    <article className="student-card">
      <img
        src={student.photo}
        alt={student.name}
        className="student-photo"
      />
      <div className="student-info">
        <h2>{student.name}</h2>
        <p><strong>Roll Number:</strong> {student.rollNumber}</p>
        <p><strong>Department:</strong> {student.department}</p>
        <p><strong>Semester:</strong> {student.semester}</p>
        <p className="student-cgpa">
          <strong>CGPA:</strong> {student.cgpa}
        </p>
      </div>
    </article>
  );
}

export default StudentCard;