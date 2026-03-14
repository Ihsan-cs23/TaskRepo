function StudentProfileCard(props) {
  return (
    <div className="card">

      <img
        
      />

      <h2>Name: {props.name}</h2>

      <p><b>Age:</b> {props.age}</p>
      <p><b>Grade:</b> {props.grade}</p>
      <p><b>Course:</b> {props.course}</p>

      <button className="btn">View Profile</button>

    </div>
  )
}

export default StudentProfileCard