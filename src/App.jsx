import React from "react";
import Student from "./Containers/Student";
import Staff from "./Containers/Staff";
import Subjects from "./Containers/Subjects";
import Classes from "./Containers/Classes";
import Library from "./Containers/Library";

const App = () => {
  return (
    <div>
      <Student />
      <Staff />
      <Subjects />
      <Classes />
      <Library />
    </div>
  );
};

export default App;
