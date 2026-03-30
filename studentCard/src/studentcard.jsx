const Studentcard = ({ data }) => {
  return (
    <div className="card">
      <h1>{data.name}</h1>
      <p>Age: {data.age}</p>
      <p>Course: {data.course}</p>
    </div>
  );
};

export default Studentcard
