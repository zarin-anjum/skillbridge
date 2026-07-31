import { useEffect, useState } from "react";
import { auth } from "../../../firebase";
import { Users, Building2, BadgeCheck, Clock3, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const AdminPanel = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = await auth.currentUser.getIdToken();

      const res = await fetch("http://localhost:5000/api/users/admin/stats", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      setStats(data);
    } catch {
      toast.error("Failed to load statistics");
    }
  };

  if (!stats) {
    return <div className="p-10 text-center dark:text-white">Loading...</div>;
  }

  const cards = [
    {
      title: "Students",
      value: stats.totalStudents,
      icon: Users,
      color: "bg-blue-500",
    },
    {
      title: "Companies",
      value: stats.totalCompanies,
      icon: Building2,
      color: "bg-purple-500",
    },
    {
      title: "Verified",
      value: stats.verifiedCompanies,
      icon: BadgeCheck,
      color: "bg-green-500",
    },
    {
      title: "Pending",
      value: stats.pendingCompanies,
      icon: Clock3,
      color: "bg-yellow-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Faculty Dashboard
            </h1>

            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Monitor students, verify companies and manage the SkillBridge
              platform.
            </p>
          </div>

          <Link
            to="/faculty/companies"
            className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-medium text-white transition hover:bg-purple-700"
          >
            <Building2 size={18} />
            Manage Companies
          </Link>
        </div>

        {/* Stat Cards */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {card.title}
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                    {card.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-4 ${card.color}`}>
                  <card.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Section */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Quick Actions */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <h2 className="text-xl font-semibold dark:text-white">
              Quick Actions
            </h2>

            <div className="mt-5 space-y-4">
              <Link
                to="/faculty/companies"
                className="flex items-center justify-between rounded-xl bg-purple-50 p-5 transition hover:bg-purple-100 dark:bg-purple-900/20 dark:hover:bg-purple-900/40"
              >
                <div>
                  <h3 className="font-semibold text-purple-700 dark:text-purple-300">
                    Manage Companies
                  </h3>

                  <p className="text-sm text-gray-500">
                    Approve or reject company registrations
                  </p>
                </div>

                <ArrowRight className="text-purple-600" />
              </Link>

              <Link
                to="/faculty/students"
                className="flex items-center justify-between rounded-xl bg-blue-50 p-5 transition hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/40"
              >
                <div>
                  <h3 className="font-semibold text-blue-700 dark:text-blue-300">
                    Student Directory
                  </h3>

                  <p className="text-sm text-gray-500">
                    Browse all registered students
                  </p>
                </div>

                <ArrowRight className="text-blue-600" />
              </Link>
            </div>
          </div>

          {/* Pending Companies */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <h2 className="text-xl font-semibold dark:text-white">
              Pending Company Approvals
            </h2>

            <div className="mt-5 space-y-4">
              {stats.recentCompanies.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400">
                  No pending companies.
                </p>
              ) : (
                stats.recentCompanies.map((company) => (
                  <div
                    key={company._id}
                    className="rounded-xl border border-gray-200 p-5 transition hover:border-purple-300 hover:shadow-sm dark:border-gray-700"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {company.companyName}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          {company.email}
                        </p>

                        <p className="mt-1 text-sm text-gray-400">
                          {company.industry || "Industry not specified"}
                        </p>
                      </div>

                      <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
                        Pending
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* System Summary */}
        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="text-xl font-semibold dark:text-white">
            System Summary
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl bg-green-50 p-5 dark:bg-green-900/20">
              <p className="text-sm text-gray-500">Verified Companies</p>

              <p className="mt-2 text-3xl font-bold text-green-600">
                {stats.verifiedCompanies}
              </p>
            </div>

            <div className="rounded-xl bg-yellow-50 p-5 dark:bg-yellow-900/20">
              <p className="text-sm text-gray-500">Pending Approval</p>

              <p className="mt-2 text-3xl font-bold text-yellow-600">
                {stats.pendingCompanies}
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 p-5 dark:bg-blue-900/20">
              <p className="text-sm text-gray-500">Registered Students</p>

              <p className="mt-2 text-3xl font-bold text-blue-600">
                {stats.totalStudents}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
