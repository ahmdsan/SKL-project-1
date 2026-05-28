function ProfileCard({ student }) {
  return (
    <div className="card">
      <div className="card-image">
        <img src={student.image} alt={student.name} />
      </div>
      <div className="card-body">
        <h3 className="card-name">{student.name}</h3>
        <p className="card-class">{student.class}</p>
        <div className="card-hobby">
          <span className="hobby-label">Hobi</span>
          <span>{student.hobby}</span>
        </div>
      </div>
    </div>
  )
}

export default ProfileCard
