import { students } from "../Data/students";
import Button from "../Util/Button";
import Heading from "../Util/Heading";
import SearchBar from "../Util/SearchBar";
import Table from "../Util/Table";

const Student = () => {
  const columns = Object.keys(students[0]);
  const value = "Student";
  return (
    <>
      <Heading value={value} />
      <SearchBar value={value} />
      <Button value={value} />
      <Table cols={columns} data={students} />
    </>
  );
};
export default Student;
