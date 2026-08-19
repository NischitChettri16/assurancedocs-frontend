"use client";

import {
ResponsiveContainer,
LineChart,
Line,
XAxis,
YAxis,
Tooltip,
PieChart,
Pie,
Cell,
} from "recharts";

const trendData = [
{ month: "Jan", count: 120 },
{ month: "Feb", count: 180 },
{ month: "Mar", count: 260 },
{ month: "Apr", count: 300 },
{ month: "May", count: 380 },
{ month: "Jun", count: 450 },
];

const providerData = [
{
name: "Coursera",
value: 55,
},
{
name: "Udemy",
value: 35,
},
{
name: "Others",
value: 10,
},
];

const COLORS = [
"#2563EB",
"#10B981",
"#F59E0B",
];

export default function AnalyticsSection() {
return ( <div className="mt-8 grid gap-8 lg:grid-cols-3">
  <div className="rounded-3xl bg-white p-6 shadow-sm lg:col-span-2">

    <h2 className="mb-4 text-xl font-bold">
      Verification Trends
    </h2>

    <div className="h-80">

      <ResponsiveContainer
        width="100%"
        height="100%"
      >

        <LineChart data={trendData}>

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="count"
            stroke="#2563EB"
            strokeWidth={4}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>

  </div>

  <div className="rounded-3xl bg-white p-6 shadow-sm">

    <h2 className="mb-4 text-xl font-bold">
      Provider Distribution
    </h2>

    <div className="h-80">

      <ResponsiveContainer
        width="100%"
        height="100%"
      >

        <PieChart>

          <Pie
            data={providerData}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
          >

            {providerData.map(
              (entry, index) => (
                <Cell
                  key={index}
                  fill={
                    COLORS[index]
                  }
                />
              )
            )}

          </Pie>

          <Tooltip />

        </PieChart>

      </ResponsiveContainer>

    </div>

  </div>

</div>


);
}
