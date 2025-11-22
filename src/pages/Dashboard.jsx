import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

// Reusable Stat Card
function StatCard({ title, value }) {
  return (
    <div className="bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 rounded-2xl p-5">
      <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
      <div className="text-3xl font-bold mt-2">{value}</div>
    </div>
  );
}

// Reusable container card
function Card({ title, children, className }) {
  return (
    <div className={`bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 rounded-2xl p-5 ${className}`}>
      <h3 className="font-semibold text-lg mb-4">{title}</h3>
      {children}
    </div>
  );
}

export default function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const [activities, setActivities] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState({});

  const isAdmin = user.role === "admin";

  // Fetch data
  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("user") || "{}");
    setUser(loggedInUser);

    const fetchData = async () => {
      try {
        const [custRes, actRes, taskRes] = await Promise.all([
          axios.get("http://localhost:3008/customers"),
          axios.get("http://localhost:3008/activities"),
          axios.get("http://localhost:3008/tasks"),
        ]);

        setCustomers(custRes.data);
        setActivities(actRes.data);
        setTasks(taskRes.data);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Overview of your business performance
          </p>
        </div>

        {/* Admin-only Add Customer Button */}
        {isAdmin && (
          <Link to="/create-customer">
            <button className="px-5 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition font-semibold">
              + Add Customer
            </button>
          </Link>
        )}
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard title="Total Customers" value={customers.length} />
        <StatCard title="Pipeline Value" value="$128k" />
        <StatCard title="Open Tickets" value="24" />
        <StatCard title="Avg. CSAT" value="4.6/5" />
        {isAdmin && <StatCard title="Admin Reports" value="42" />}
      </div>

      {/* Activity & Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <Card title="Recent Activity" className="lg:col-span-2">
          <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
            {activities.length === 0 ? (
              <p className="text-slate-500 dark:text-slate-400">No recent activity</p>
            ) : (
              activities.map((act) => (
                <div key={act.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                  <div>
                    <p className="font-medium">{act.user}</p>
                    <p className="text-sm text-slate-500">{act.action}</p>
                  </div>
                  <span className="text-xs text-slate-400">{act.timeStamp}</span>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Tasks */}
        <Card title="Team Tasks">
          <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
            {tasks.length === 0 ? (
              <p className="text-slate-500 dark:text-slate-400">No tasks assigned</p>
            ) : (
              tasks.map((task) => (
                <div key={task.id} className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                  <span className="font-medium">{task.name}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${task.status === "Pending" ? "bg-yellow-500" : "bg-green-600"}`}>
                    {task.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>

      {/* Admin-only Management Links */}
      {isAdmin && (
        <div className="mt-10 space-x-4">
          <Link to="/manage-users">
            <button className="px-5 py-2 bg-red-600 text-white rounded-xl hover:bg-red-500 transition font-semibold">
              Manage Users
            </button>
          </Link>
          <Link to="/settings">
            <button className="px-5 py-2 bg-gray-600 text-white rounded-xl hover:bg-gray-500 transition font-semibold">
              Settings
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}
