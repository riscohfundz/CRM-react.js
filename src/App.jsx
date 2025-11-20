import React, { useState } from "react";
import { Routes, Route } from "react-router";

import Login from "./pages/Login";
import SignUp from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import CustomerDetails from "./pages/CustomerDetails";
import CreateCustomer from "./pages/CreateCustomer";
import Edit from "./pages/Edit";
import DeleteCustomer from "./pages/DeleteCustomer";
import Settings from "./pages/Settings";
import ManageUsers from "./pages/ManageUsers"; // ← added

import Layout from "./components/Layout";
import AdminRoute from "./components/AdminRoute";

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const Protected = ({children}) => (
    <AdminRoute>
      <Layout sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>
        {children}
      </Layout>
    </AdminRoute>
  )

  return (
     <Routes>
      {/* Public Pages */}
      <Route path="/" element={<SignUp />} />
      <Route path="/login" element={<Login />} />

      {/* Protected Admin Pages */}
      <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
      <Route path="/customers" element={<Protected><Customers /></Protected>} />
      <Route path="/customers/:id" element={<Protected><CustomerDetails /></Protected>} />
      <Route path="/create-customer" element={<Protected><CreateCustomer /></Protected>} />
      <Route path="/edit-customer/:id" element={<Protected><Edit /></Protected>} />
      <Route path="/delete-customer/:id" element={<Protected><DeleteCustomer /></Protected>} />
      <Route path="/settings" element={<Protected><Settings /></Protected>} />

      {/* Admin Manage Users */}
      <Route path="/manage-users" element={<Protected><ManageUsers /></Protected>} />
    </Routes>
  )
}

export default App;
