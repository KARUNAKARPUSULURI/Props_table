import { subjects } from "../Data/subjects";
import Button from "../Util/Button";
import Heading from "../Util/Heading";
import SearchBar from "../Util/SearchBar";
import Table from "../Util/Table";

const Subjects = () => {
  const columns = Object.keys(subjects[0]);
  const value = "Subject";
  return (
    <>
      <Heading value={value} />
      <SearchBar value={value} />
      <Button value={value} />
      <Table cols={columns} data={subjects} />
    </>
  );
};
export default Subjects;
