import React, { useEffect } from "react";
import Button from "../components/ui/Button";
import api from "../api/axiosInterceptors";
import { useAppSelector } from "../app/hooks";
import Sidebar from "../components/layout/Sidebar";
import { useDispatch } from "react-redux";
import { toggleSidebar } from "../features/ui/uiSlice";

const Dashboard = () => {
  const dispatch = useDispatch()
  const user = useAppSelector((state) => state.auth.user);
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  console.log("Redux user:", user);
  console.log("Authenticated:", isAuthenticated);

  useEffect(() => {
    const getEmp = async () => {
      try {
        const res = await api.get("/employees");

        console.log("Api response", res.data);
      } catch (error) {
        console.log(error);
      }
    };

    getEmp();
  }, []);

  const addEmployee = async () => {
    const employeeData = {
      name: "Rahul",
      department: "Frontend Developer",
    };

    try {
      const res = await api.post("/employees", employeeData);
      console.log("Employee created:", res.data);
    } catch (error) {
      console.log(error);
    }
  };


  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />
      <div className="flex-1 min-w-0">
        <header className="flex items-center gap-4 bg-white p-4 shadow-sm">
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="rounded-md p-2 hover:bg-slate-100"
          >
            ☰
          </button>

          <h2 className="font-semibold text-lg">Dashboard</h2>

          <div className="ml-auto">Welcome, {user?.name}</div>
        </header>

        {/* main content */}
        <main className="p-6">
          <h1>Welcome, {user?.name}</h1>
          <h1 className="my-2">Features to practice:</h1>
          <div className="flex gap-2">
            <Button label="Portal" navigation="/portal" />
            <button onClick={addEmployee}>Add Employee</button>
            <Button label="Form Submission" navigation="/form" />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
