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
import ManageUsers from "./pages/ManageUsers";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<SignUp />} />
      <Route path="/login" element={<Login />} />

      {/* Protected Pages (all logged-in users) */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Layout sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customers"
        element={
          <ProtectedRoute>
            <Layout sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>
              <Customers />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customers/:id"
        element={
          <ProtectedRoute>
            <Layout sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>
              <CustomerDetails />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/create-customer"
        element={
          <ProtectedRoute>
            <Layout sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>
              <CreateCustomer />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit-customer/:id"
        element={
          <ProtectedRoute>
            <Layout sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>
              <Edit />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/delete-customer/:id"
        element={
          <ProtectedRoute>
            <Layout sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>
              <DeleteCustomer />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Layout sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>
              <Settings />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Admin-only page */}
      <Route
        path="/manage-users"
        element={
          <AdminRoute>
            <Layout sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>
              <ManageUsers />
            </Layout>
          </AdminRoute>
        }
      />
    </Routes>
  );
};

export default App;
