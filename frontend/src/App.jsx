import React from "react";
import { Toaster } from "react-hot-toast";
import { Navigate, Route, Routes } from "react-router-dom";
import LoginLoading from "./pages/LoginLoading";
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import Attendance from "./pages/Attendance";
import Leaves from "./pages/Leaves";
import StudentFees from "./pages/StudentFees";
import Settings from "./pages/Settings";
import PrintFees from "./pages/PrintFees";
import PrintAttendance from "./pages/PrintAttendance";
import LoginForm from "./components/LoginForm";
import Teachers from "./pages/Teachers";
import Student from "./pages/Student";
import Class from "./pages/Class";
import Subjects from "./pages/Subjects";

const App = () => {
  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/login" element={<LoginLoading />} />
        <Route
          path="/login/admin"
          element={
            <LoginForm
              role="admin"
              title="Admin Login"
              subtitle="Sign to mange your organized"
            />
          }
        />
        <Route
          path="/login/teacher"
          element={
            <LoginForm
              role="teacher"
              title="Teacher Portal"
              subtitle="Sign to mange your classes"
            />
          }
        />
        <Route
          path="/login/student"
          element={
            <LoginForm
              role="student"
              title="Student Portal"
              subtitle="Welcome Here!"
            />
          }
        />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/leaves" element={<Leaves />} />
          <Route path="/fees" element={<StudentFees />} />
           <Route path="/teachers" element={<Teachers />} />
            <Route path="/students" element={<Student />} />
             <Route path="/classes" element={<Class />} />
             <Route path="/subjects" element={<Subjects />} />
          <Route path="/setting" element={<Settings />} />
        </Route>
        <Route path="/print/fees/:id" element={<PrintFees />} />
        <Route path="/print/attendance/:id" element={<PrintAttendance />} />
        <Route path="*" element={<Navigate replace to="/dashboard" />} />
      </Routes>
    </>
  );
};

export default App;
