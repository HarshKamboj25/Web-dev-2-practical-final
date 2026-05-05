import { UserContext } from "./UserContext";
import Child from "./Child";

function Parent() {
  const student = {
    name: "Harsh Kamboj",
    course: "B.tech Cse Ai/ml",
    subject: "Web Dev 2"
  };

  return (
    <div className="box">
      <h3>Context </h3>

      <UserContext.Provider value={student}>
        <Child />
      </UserContext.Provider>
    </div>
  );
}

export default Parent;