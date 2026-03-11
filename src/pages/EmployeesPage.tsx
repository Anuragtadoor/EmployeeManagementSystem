import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getEmployees,
  deleteEmployee,
  exportEmployees,
} from "../api/employeeApi";
import EmployeeTable from "../components/EmployeeTable";
import type { Employee } from "../types/Employee";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function EmployeesPage() {
  const queryClient = useQueryClient();

  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading, error } = useQuery<Employee[]>({
    queryKey: ["employees", search, page],
    queryFn: () => getEmployees(search, page),
    retry: false,
  });

  const mutation = useMutation({
    mutationFn: deleteEmployee,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
  });

  const handleDelete = (id: number) => {
    mutation.mutate(id);
  };

  const handleEdit = (employee: Employee) => {
    navigate(`/edit/${employee.id}`);
  };

  const handleDownload = async () => {
    const file = await exportEmployees();

    const url = window.URL.createObjectURL(new Blob([file]));

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "employees.xlsx");

    document.body.appendChild(link);
    link.click();
  };

  if (isLoading) return <p>Loading...</p>;

  if (error) return <p>Failed to load employees</p>;

  return (
    <div>
      <h2>Employees</h2>

      <div style={{ marginBottom: 10 }}>
        <button onClick={() => navigate("/add")}>Add Employee</button>

        <button onClick={handleDownload} style={{ marginLeft: 10 }}>
          Download Excel
        </button>
      </div>

      <input
        placeholder="Search employees..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      {data && (
        <EmployeeTable
          employees={data}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      )}

      <div style={{ marginTop: 20 }}>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Previous
        </button>

        <span style={{ margin: "0 10px" }}>Page {page}</span>

        <button onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
}
