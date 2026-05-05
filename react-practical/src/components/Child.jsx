import { useContext } from "react";
import { UserContext } from "./UserContext";

function Child() {
  const student = useContext(UserContext);

  return (
    <div className="child">
      <p>Name: {student.name}</p>
      <p>Course: {student.course}</p>
      <p>Subject: {student.subject}</p>
    </div>
  );
}

export default Child;