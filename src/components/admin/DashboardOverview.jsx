import {
  dashboardStats,
  recentProjects,
  recentMessages,
} from "@/data/adminData";

import StatCard from "./common/StatCard";
import SectionHeading from "./common/SectionHeading";

export default function DashboardOverview() {
  return (
    <div>
      <SectionHeading
        title="Dashboard Overview"
        description="Welcome back! Here's what's happening with your portfolio."
      />

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((item) => (
          <StatCard key={item.id} item={item} />
        ))}
      </div>

      {/* Recent Activity */}
      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Projects */}
        <div className="overflow-hidden rounded-2xl border border-white/5 bg-white/4">
          <div className="flex items-center justify-between border-b border-white/10 p-5">
            <h3 className="font-bold text-white">
              Recent Projects
            </h3>

            <span className="text-xs text-accent">
              View All
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-105 text-left text-sm">
              <thead className="bg-white/3 text-xs uppercase text-[#707070]">
                <tr>
                  <th className="px-5 py-4">Project</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {recentProjects.map((project) => (
                  <tr
                    key={project.id}
                    className="border-t border-white/5"
                  >
                    <td className="px-5 py-4 font-semibold text-[#DFDFDF]">
                      {project.name}
                    </td>

                    <td className="px-5 py-4 text-muted">
                      {project.category}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs ${
                          project.status === "Published"
                            ? "bg-green-500/10 text-green-400"
                            : "bg-yellow-500/10 text-yellow-400"
                        }`}
                      >
                        {project.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Messages */}
        <div className="overflow-hidden rounded-2xl border border-white/5 bg-white/4">
          <div className="flex items-center justify-between border-b border-white/10 p-5">
            <h3 className="font-bold text-white">
              Recent Messages
            </h3>

            <span className="text-xs text-accent">
              View All
            </span>
          </div>

          <div className="divide-y divide-white/5">
            {recentMessages.map((message) => (
              <div key={message.id} className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <h4 className="text-sm font-bold text-[#DFDFDF]">
                    {message.name}
                  </h4>

                  <span className="text-xs text-[#707070]">
                    {message.date}
                  </span>
                </div>

                <p className="mt-1 text-xs text-[#707070]">
                  {message.email}
                </p>

                <p className="mt-3 text-sm text-muted">
                  {message.message}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}