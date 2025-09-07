import React, { useState, useEffect, useMemo } from "react";
import { useTable, useSortBy, useFilters } from "react-table";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSort, faSortUp, faSortDown } from "@fortawesome/free-solid-svg-icons";
import api from "../../api";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await api.get("/users");
        setUsers(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        setError("Failed to load users.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const columns = useMemo(
    () => [
      { Header: "Name", accessor: "name" },
      { Header: "Email", accessor: "email" },
      { Header: "Address", accessor: "address" },
      { Header: "Role", accessor: "role" },
    ],
    []
  );

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
    setFilter,
  } = useTable({ columns, data: users }, useFilters, useSortBy);

  const handleFilterChange = (e, columnId) => {
    const value = e.target.value || undefined;
    setFilter(columnId, value);
  };

  if (loading) return <p>Loading users...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="overflow-x-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        <input
          onChange={(e) => handleFilterChange(e, "name")}
          placeholder="Filter by Name"
          className="p-2 border rounded"
        />
        <input
          onChange={(e) => handleFilterChange(e, "email")}
          placeholder="Filter by Email"
          className="p-2 border rounded"
        />
        <input
          onChange={(e) => handleFilterChange(e, "address")}
          placeholder="Filter by Address"
          className="p-2 border rounded"
        />
        <input
          onChange={(e) => handleFilterChange(e, "role")}
          placeholder="Filter by Role"
          className="p-2 border rounded"
        />
      </div>
      <table {...getTableProps()} className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          {headerGroups.map((headerGroup) => (
            <tr {...headerGroup.getHeaderGroupProps()} key={headerGroup.getHeaderGroupProps().key}>
              {headerGroup.headers.map((column) => (
                <th
                  {...column.getHeaderProps(column.getSortByToggleProps())}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  key={column.getHeaderProps().key}
                >
                  {column.render("Header")}
                  <span className="ml-2">
                    {column.isSorted ? (column.isSortedDesc ? <FontAwesomeIcon icon={faSortDown} /> : <FontAwesomeIcon icon={faSortUp} />) : <FontAwesomeIcon icon={faSort} />}
                  </span>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody {...getTableBodyProps()} className="bg-white divide-y divide-gray-200">
          {rows.map((row) => {
            prepareRow(row);
            const { key, ...restRowProps } = row.getRowProps();
            return (
              <tr key={key} {...restRowProps}>
                {row.cells.map((cell) => (
                  <td {...cell.getCellProps()} key={cell.getCellProps().key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{cell.render("Cell")}</td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default UserManagement;