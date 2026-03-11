import { BrowserRouter, Routes, Route } from "react-router-dom";

import EmployeesPage from "./pages/EmployeesPage";
import AddEmployeePage from "./pages/AddEmployeePage";
import EditEmployeePage from "./pages/EditEmployeePage";
import LoginPage from "./pages/LoginPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<EmployeesPage />} />

        <Route path="/add" element={<AddEmployeePage />} />

        <Route path="/edit/:id" element={<EditEmployeePage />} />
      </Routes>
    </BrowserRouter>
  );
}
