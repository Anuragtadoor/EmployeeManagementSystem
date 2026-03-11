import { useState } from "react";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { updateEmployee, getEmployeeById } from "../api/employeeApi";
import type { Employee } from "../types/Employee";

export default function EditEmployeePage() {
  const { id } = useParams();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery<Employee>({
    queryKey: ["employee", id],
    queryFn: () => getEmployeeById(Number(id)),
  });

  const [form, setForm] = useState<Employee | null>(data ?? null);

  const mutation = useMutation({
    mutationFn: updateEmployee,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
  });

  if (isLoading || !data) return <p>Loading...</p>;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form!,
      [e.target.name]:
        e.target.name === "salary" ? Number(e.target.value) : e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutation.mutate(form!);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={form?.name ?? ""} onChange={handleChange} />

      <input name="email" value={form?.email ?? ""} onChange={handleChange} />

      <input
        name="department"
        value={form?.department ?? ""}
        onChange={handleChange}
      />

      <input
        name="salary"
        type="number"
        value={form?.salary ?? 0}
        onChange={handleChange}
      />

      <button type="submit">Update Employee</button>
    </form>
  );
}
