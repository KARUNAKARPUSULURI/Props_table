import { staff } from "../Data/staff";
import Button from "../Util/Button";
import Heading from "../Util/Heading";
import SearchBar from "../Util/SearchBar";
import Table from "../Util/Table";

const Staff = () => {
  const columns = Object.keys(staff[0]);
  const value = "Staff";
  return (
    <>
      <Heading value={value} />
      <SearchBar value={value} />
      <Button value={value} />
      <Table cols={columns} data={staff} />
    </>
  );
};
export default Staff;
