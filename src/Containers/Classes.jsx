import { classes } from "../Data/classes";
import Button from "../Util/Button";
import Heading from "../Util/Heading";
import SearchBar from "../Util/SearchBar";
import Table from "../Util/Table";

const Classes = () => {
  const columns = Object.keys(classes[0]);
  const value = "Class";
  return (
    <>
      <Heading value={value}></Heading>
      <SearchBar value={value} />
      <Button value={value} />
      <Table cols={columns} data={classes} />
    </>
  );
};

export default Classes;
