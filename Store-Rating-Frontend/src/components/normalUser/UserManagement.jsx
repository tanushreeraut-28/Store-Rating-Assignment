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

  if (loading) return <p className="text-center text-white/70">Loading users...</p>;
  if (error) return <p className="text-center text-red-300">{error}</p>;

  return (
    <div className="overflow-x-auto bg-white/5 p-4 rounded-lg">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        <input
          onChange={(e) => handleFilterChange(e, "name")}
          placeholder="Filter by Name"
          className="p-2 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-300"
        />
        <input
          onChange={(e) => handleFilterChange(e, "email")}
          placeholder="Filter by Email"
          className="p-2 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-300"
        />
        <input
          onChange={(e) => handleFilterChange(e, "address")}
          placeholder="Filter by Address"
          className="p-2 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-300"
        />
        <input
          onChange={(e) => handleFilterChange(e, "role")}
          placeholder="Filter by Role"
          className="p-2 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-300"
        />
      </div>
      <table {...getTableProps()} className="min-w-full divide-y divide-white/20">
        <thead className="bg-white/10">
          {headerGroups.map((headerGroup) => (
            <tr {...headerGroup.getHeaderGroupProps()} key={headerGroup.getHeaderGroupProps().key}>
              {headerGroup.headers.map((column) => (
                <th
                  {...column.getHeaderProps(column.getSortByToggleProps())}
                  className="px-6 py-3 text-left text-xs font-medium text-white/80 uppercase tracking-wider cursor-pointer"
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
        <tbody {...getTableBodyProps()} className="divide-y divide-white/10">
          {rows.map((row) => {
            prepareRow(row);
            const { key, ...restRowProps } = row.getRowProps();
            return (
              <tr key={key} {...restRowProps} className="hover:bg-white/10 transition-colors">
                {row.cells.map((cell) => (
                  <td {...cell.getCellProps()} key={cell.getCellProps().key} className="px-6 py-4 whitespace-nowrap text-sm text-white/90">{cell.render("Cell")}</td>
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