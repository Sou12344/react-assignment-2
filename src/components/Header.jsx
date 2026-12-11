function Header({ totalStudents }) {
  return (
    <header className="portal-header">
      <h1>Student Information Management</h1>
      <p>Browse student profiles and sort records by CGPA</p>
      <span className="student-count">Total Students: {totalStudents}</span>
    </header>
  );
}

export default Header;