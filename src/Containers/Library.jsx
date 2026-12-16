import React from "react";
import Table from "../Util/Table";
import { library } from "../Data/library";
import Button from "../Util/Button";
import Heading from "../Util/Heading";
import SearchBar from "../Util/SearchBar";

const Library = () => {
  const columns = Object.keys(library[0]);
  const value = "Library";
  return (
    <div>
      <Heading value={value} />
      <SearchBar value={value} />
      <Button value={value} />
      <Table cols={columns} data={library} />
    </div>
  );
};

export default Library;
