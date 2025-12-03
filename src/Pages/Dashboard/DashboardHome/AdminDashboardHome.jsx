import { useQuery } from "@tanstack/react-query";
import React from "react";
import useAxiosSequre from "../../../Hooks/useAxiosSequre";
import { Legend, Pie, PieChart, Tooltip } from "recharts";

const AdminDashboardHome = () => {
  const axiosSequr = useAxiosSequre();
  const { data: deliveryStats = [] } = useQuery({
    queryKey: ["delivery-status-stas"],
    queryFn: async () => {
      const res = await axiosSequr.get("/parcels/parcel-status/stats");
      return res.data;
    },
  });

  const getPieChartData = (data) => {
    return data.map((item) => {
      return {
        name: item.status,
        value: item.count,
      };
    });
  };
  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div className="stats shadow">
        {deliveryStats.map((stat) => (
          <div key={stat._id} className="stat">
            <div className="stat-figure text-secondary">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="inline-block h-8 w-8 stroke-current"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
            </div>
            <div className="stat-title">{stat._id}</div>
            <div className="stat-value">{stat.count}</div>
            <div className="stat-desc">Jan 1st - Feb 1st</div>
          </div>
        ))}
      </div>
      <div className="w-full h-[400px]">
        <PieChart
          style={{
            width: "100%",
            maxWidth: "500px",
            maxHeight: "80vh",
            aspectRatio: 2,
          }}
          responsive
        >
          <Pie
            dataKey="value"
            startAngle={180}
            endAngle={0}
            data={getPieChartData(deliveryStats)}
            cx="50%"
            cy="100%"
            outerRadius="120%"
            fill="#8884d8"
            label
            isAnimationActive={true}
          />
          <Legend></Legend>
          <Tooltip></Tooltip>
        </PieChart>
      </div>
    </div>
  );
};

export default AdminDashboardHome;
// import { useQuery } from "@tanstack/react-query";
// import React from "react";
// import useAxiosSequre from "../../../Hooks/useAxiosSequre";
// import {
//   Legend,
//   Pie,
//   PieChart,
//   Tooltip,
//   ResponsiveContainer,
//   Cell,
// } from "recharts";

// const COLORS = ["#0088FE", "#FFBB28", "#FF8042", "#00C49F", "#AF19FF"];

// const AdminDashboardHome = () => {
//   const axiosSequr = useAxiosSequre();
//   const { data: deliveryStats = [] } = useQuery({
//     queryKey: ["delivery-status-stas"],
//     queryFn: async () => {
//       const res = await axiosSequr.get("/parcels/parcel-status/stats");
//       return res.data;
//     },
//   });

//   // Convert API data to Recharts format
//   const getPieChartData = (data) => {
//     return data.map((item) => {
//       return {
//         name: item.status || "unknown",
//         value: item.count,
//       };
//     });
//   };

//   return (
//     <div>
//       <h2>Admin Dashboard</h2>

//       {/* Stats Section */}
//       <div className="stats shadow">
//         {deliveryStats.map((stat, i) => (
//           <div key={i} className="stat">
//             <div className="stat-figure text-secondary">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 className="inline-block h-8 w-8 stroke-current"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
//                 ></path>
//               </svg>
//             </div>
//             <div className="stat-title">{stat._id || "unknown"}</div>
//             <div className="stat-value">{stat.count}</div>
//             <div className="stat-desc">Jan 1st - Feb 1st</div>
//           </div>
//         ))}
//       </div>

//       {/* PieChart Section */}
//       <div className="w-full h-[400px] mt-6">
//         <ResponsiveContainer width="100%" height="100%">
//           <PieChart>
//             <Pie
//               dataKey="value"
//               data={getPieChartData(deliveryStats)}
//               cx="50%"
//               cy="50%"
//               outerRadius={120}
//               fill="#8884d8"
//               label
//               isAnimationActive={true}
//             >
//               {getPieChartData(deliveryStats).map((entry, index) => (
//                 <Cell key={index} fill={COLORS[index % COLORS.length]} />
//               ))}
//             </Pie>
//             <Legend />
//             <Tooltip />
//           </PieChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboardHome;
