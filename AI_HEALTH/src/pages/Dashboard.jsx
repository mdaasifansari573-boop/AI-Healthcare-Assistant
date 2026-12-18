
// =====================================================
// Dashboard Page
// Displays an overview of the sample clinical workflow,
// including statistics, triage examples, charts and tools.
// =====================================================

// React hooks
import { useMemo, useState } from "react";

// React Router navigation
import { useNavigate } from "react-router-dom";

// Icons from Lucide React
import {
  Activity,
  AlertTriangle,
  BrainCircuit,
  ChevronRight,
  HeartPulse,
  Search,
  Users,
  UserRound,
  Stethoscope,
  Pill,
  Microscope,
} from "lucide-react";

// Chart components from Recharts
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// Import sample dashboard data
import { chartData, sampleCases } from "../utils.js";

// Reusable UI components
import {
  Badge,
  PageHeading,
  Panel,
  StatCard,
} from "../components/UI.jsx";


// =====================================================
// Main Dashboard Component
// =====================================================

export default function Dashboard() {

  // State for the search input
  const [search, setSearch] = useState("");

  // React Router navigation function
  const navigate = useNavigate();


  // ===================================================
  // Filter sample cases based on search input
  // ===================================================

  const filtered = useMemo(() => {
    return sampleCases.filter((item) =>
      `${item.id} ${item.symptom} ${item.condition}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [search]);


  // ===================================================
  // Quick access navigation items
  // ===================================================

  const quickAccessItems = [
    {
      path: "/symptoms",
      icon: Stethoscope,
      title: "Symptom checker",
      desc: "Explore the symptom interface",
    },
    {
      path: "/drug-checker",
      icon: Pill,
      title: "Drug interaction demo",
      desc: "Compare sample medications",
    },
    {
      path: "/image-review",
      icon: Microscope,
      title: "Image review",
      desc: "Preview a local image",
    },
  ];


  // ===================================================
  // Dashboard UI
  // ===================================================

  return (
    <div className="space-y-6">

      {/* -----------------------------------------------
          1. Page Heading
      ------------------------------------------------ */}

      <PageHeading
        title="Overview"
        description="A clean snapshot of the sample clinical dashboard."
      />


      {/* -----------------------------------------------
          2. Welcome / Demo Information
      ------------------------------------------------ */}

      <div className="flex gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/80 p-4 sm:p-5">

        {/* Welcome icon */}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
          <HeartPulse size={21} />
        </div>

        {/* Welcome message */}
        <div>
          <p className="text-sm font-bold text-indigo-950">
            Welcome to the public demo
          </p>

          <p className="mt-1 text-sm leading-6 text-indigo-900/80">
            Explore each section without creating an account.
            Patient cases, numbers and vitals are illustrative
            sample data, not live hospital records.
          </p>
        </div>

      </div>


      {/* -----------------------------------------------
          3. Dashboard Statistics Cards
      ------------------------------------------------ */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {/* Total sample triage records */}
        <StatCard
          label="Sample triage queue"
          value="24"
          note="Illustrative records"
          icon={Users}
          tone="indigo"
        />

        {/* High-priority sample cases */}
        <StatCard
          label="High-priority examples"
          value="03"
          note="For interface preview"
          icon={AlertTriangle}
          tone="amber"
        />

        {/* Sample AI inference time */}
        <StatCard
          label="Inference latency"
          value="118 ms"
          note="Placeholder metric"
          icon={BrainCircuit}
          tone="emerald"
        />

        {/* Current user session */}
        <StatCard
          label="Current session"
          value="Guest"
          note="No account needed"
          icon={UserRound}
          tone="sky"
        />

      </div>


      {/* -----------------------------------------------
          4. Recent Triage Examples
      ------------------------------------------------ */}

      <Panel className="p-5 sm:p-6">

        {/* Section heading and search input */}
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

          {/* Section title */}
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Recent triage examples
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Fictional examples for the interface layout.
            </p>
          </div>

          {/* Search field */}
          <div className="relative">

            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search examples..."
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 sm:w-56"
            />

          </div>

        </div>


        {/* Triage examples table */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-[650px] text-left text-sm">

            {/* Table headings */}
            <thead>
              <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">

                <th className="pb-3 pr-4">Case ID</th>
                <th className="pb-3 pr-4">Example symptoms</th>
                <th className="pb-3 pr-4">Demo flag</th>
                <th className="pb-3 pr-4">Summary</th>
                <th className="pb-3">Action</th>

              </tr>
            </thead>


            {/* Table data */}
            <tbody>

              {filtered.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-slate-50 last:border-0 hover:bg-slate-50/70"
                >

                  {/* Case ID */}
                  <td className="py-4 pr-4 font-bold text-indigo-700">
                    #{item.id}
                  </td>

                  {/* Symptoms */}
                  <td className="py-4 pr-4 text-slate-600">
                    {item.symptom}
                  </td>

                  {/* Risk score and risk level */}
                  <td className="py-4 pr-4">
                    <Badge
                      tone={
                        item.risk === "High"
                          ? "red"
                          : item.risk === "Medium"
                          ? "amber"
                          : "green"
                      }
                    >
                      {item.score}% · {item.risk}
                    </Badge>
                  </td>

                  {/* Condition summary */}
                  <td className="py-4 pr-4 font-medium text-slate-700">
                    {item.condition}
                  </td>

                  {/* Navigate to symptom checker */}
                  <td className="py-4">
                    <button
                      onClick={() => navigate("/symptoms")}
                      className="font-semibold text-indigo-600 hover:text-indigo-800"
                    >
                      Explore
                      <ChevronRight size={13} className="inline" />
                    </button>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>


          {/* Display when search returns no results */}
          {filtered.length === 0 && (
            <p className="py-8 text-center text-sm text-slate-500">
              No examples match that search.
            </p>
          )}

        </div>

      </Panel>


      {/* -----------------------------------------------
          5. Charts and Quick Access Section
      ------------------------------------------------ */}

      <div className="grid gap-6 xl:grid-cols-[1.2fr_.8fr]">


        {/* =============================================
            5A. Sample Heart Rate Chart
        ============================================= */}

        <Panel className="p-5 sm:p-6">

          {/* Chart heading */}
          <div className="mb-4">
            <h2 className="font-bold text-slate-900">
              Sample heart-rate trend
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Static values · not connected to a device.
            </p>
          </div>


          {/* Responsive area chart */}
          <div className="h-64">

            <ResponsiveContainer width="100%" height="100%">

              <AreaChart
                data={chartData}
                margin={{
                  top: 8,
                  right: 8,
                  left: -20,
                  bottom: 0,
                }}
              >

                {/* Gradient background for chart area */}
                <defs>
                  <linearGradient
                    id="heartFill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#6366f1"
                      stopOpacity={0.2}
                    />

                    <stop
                      offset="95%"
                      stopColor="#6366f1"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>


                {/* Chart grid */}
                <CartesianGrid
                  stroke="#eef0f5"
                  vertical={false}
                />

                {/* X-axis: Time */}
                <XAxis
                  dataKey="time"
                  tickLine={false}
                  axisLine={false}
                  tick={{
                    fontSize: 11,
                    fill: "#94a3b8",
                  }}
                />

                {/* Y-axis: Heart rate */}
                <YAxis
                  domain={[60, 100]}
                  tickLine={false}
                  axisLine={false}
                  tick={{
                    fontSize: 11,
                    fill: "#94a3b8",
                  }}
                />

                {/* Tooltip on chart hover */}
                <Tooltip />

                {/* Heart rate area */}
                <Area
                  type="monotone"
                  dataKey="heart"
                  name="Heart rate (BPM)"
                  stroke="#6366f1"
                  strokeWidth={2.5}
                  fill="url(#heartFill)"
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

        </Panel>


        {/* =============================================
            5B. Quick Access Navigation
        ============================================= */}

        <Panel className="p-5 sm:p-6">

          {/* Quick access heading */}
          <h2 className="font-bold text-slate-900">
            Quick access
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Jump directly to a tool.
          </p>


          {/* Navigation buttons */}
          <div className="mt-4 space-y-3">

            {quickAccessItems.map((item) => {

              // Get the icon component dynamically
              const Icon = item.icon;

              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className="flex w-full items-center gap-3 rounded-xl border border-slate-100 p-3 text-left transition hover:border-indigo-200 hover:bg-indigo-50/40"
                >

                  {/* Navigation icon */}
                  <div className="rounded-xl bg-slate-100 p-2.5 text-slate-600">
                    <Icon size={18} />
                  </div>

                  {/* Navigation title and description */}
                  <div className="min-w-0 flex-1">

                    <p className="text-sm font-bold text-slate-800">
                      {item.title}
                    </p>

                    <p className="mt-0.5 text-xs text-slate-500">
                      {item.desc}
                    </p>

                  </div>

                  {/* Navigation arrow */}
                  <ChevronRight
                    size={16}
                    className="text-slate-400"
                  />

                </button>
              );
            })}

          </div>

        </Panel>

      </div>

    </div>
  );
}
