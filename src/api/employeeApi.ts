import axios from "axios";
import type { Employee } from "../types/Employee";
import type { CreateEmployeeDto } from "../types/CreateEmployeeDto";

export const getEmployees = async (
  search: string,
  pageNumber: number,
): Promise<Employee[]> => {
  const res = await axios.get("https://localhost:7016/api/employees", {
    params: {
      search,
      pageNumber,
      pageSize: 5,
    },
  });

  return res.data;
};

export const getEmployeeById = async (id: number): Promise<Employee> => {
  const res = await axios.get<Employee>(
    `https://localhost:7016/api/employees/${id}`,
  );
  return res.data;
};

export const deleteEmployee = async (id: number) => {
  await axios.delete(`https://localhost:7016/api/employees/${id}`);
};

export const createEmployee = async (employee: CreateEmployeeDto) => {
  const res = await axios.post(
    "https://localhost:7016/api/employees",
    employee,
  );

  return res.data;
};

export const updateEmployee = async (employee: Employee) => {
  const res = await axios.put(
    `https://localhost:7016/api/employees/${employee.id}`,
    employee,
  );

  return res.data;
};

export const exportEmployees = async () => {
  const response = await axios.get(
    "https://localhost:7016/api/employees/export",
    {
      responseType: "blob",
    },
  );

  return response.data;
};
