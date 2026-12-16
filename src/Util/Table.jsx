const Table = ({ cols, data }) => {
  return (
    <>
      <table border="1">
        <thead>
          <tr>
            {cols.map((col, index) => (
              <>
                <th>{col[0].toUpperCase() + col.slice(1)}</th>
              </>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr>
              {cols.map((col, index) => (
                <>
                  <td>{row[col]}</td>
                </>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Table;
