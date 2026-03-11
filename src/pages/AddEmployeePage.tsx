import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEmployee } from "../api/employeeApi";
import type { CreateEmployeeDto } from "../types/CreateEmployeeDto";

export default function AddEmployeePage() {
  const queryClient = useQueryClient();

  const [form, setForm] = useState<CreateEmployeeDto>({
    name: "",
    email: "",
    department: "",
    salary: 0,
    joiningDate: "",
  });

  const mutation = useMutation({
    mutationFn: createEmployee,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutation.mutate(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input
        name="department"
        placeholder="Department"
        onChange={handleChange}
      />
      <input name="salary" type="number" onChange={handleChange} />
      <input name="joiningDate" type="date" onChange={handleChange} />
      <button type="submit">Add Employee</button>
    </form>
  );
}
