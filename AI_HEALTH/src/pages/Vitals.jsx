
// =====================================================
// Vitals Demo
// Displays sample patient vital measurements and
// visualizes example readings over time.
//
// Note: This page is not connected to real medical
// devices, patients, or live IoT data.
// =====================================================

// Import icons from Lucide React
import {
  Activity,
  HeartPulse,
  Waves,
} from "lucide-react";

// Import chart components from Recharts
import {
  Line,
  LineChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// Import sample chart data
import { chartData } from "../utils.js";

// Import reusable UI components
import {
  PageHeading,
  Panel,
  StatCard,
  Badge,
} from "../components/UI.jsx";


// =====================================================
// Main Vitals Component
// =====================================================

export default function Vitals() {

  // ===================================================
  // 1. Main User Interface
  // ===================================================

  return (
    <div>

      {/* -----------------------------------------------
          2. Page Heading
      ------------------------------------------------ */}

      <PageHeading
        eyebrow="Telemetry interface"
        title="Vitals demo"
        description="Illustrative values only; this page is not connected to a real patient or IoT device."
      />


      {/* -----------------------------------------------
          3. Patient Vital Statistics
      ------------------------------------------------ */}

      <div className="grid gap-4 sm:grid-cols-3">

        {/* Heart rate measurement */}
        <StatCard
          label="Heart rate"
          value="78 BPM"
          note="Sample reading"
          icon={HeartPulse}
          tone="amber"
        />

        {/* Oxygen saturation measurement */}
        <StatCard
          label="Oxygen saturation"
          value="98%"
          note="Sample reading"
          icon={Activity}
          tone="sky"
        />

        {/* Blood pressure measurement */}
        <StatCard
          label="Blood pressure"
          value="120/80"
          note="Sample reading"
          icon={Waves}
          tone="emerald"
        />

      </div>


      {/* -----------------------------------------------
          4. Vital Readings Chart Panel
      ------------------------------------------------ */}

      <Panel className="mt-6 p-5 sm:p-6">

        {/* ---------------------------------------------
            5. Chart Heading and Demo Badge
        --------------------------------------------- */}

        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">

          {/* Chart title and description */}
          <div>
            <h2 className="font-bold text-slate-900">
              Sample readings over time
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Static sample values used to demonstrate the chart.
            </p>
          </div>

          {/* Indicates that the chart uses demo data */}
          <Badge tone="blue">
            Demo data
          </Badge>

        </div>


        {/* ---------------------------------------------
            6. Responsive Line Chart
        --------------------------------------------- */}

        <div className="h-80">

          <ResponsiveContainer
            width="100%"
            height="100%"
          >

            {/* Main line chart using sample data */}
            <LineChart
              data={chartData}
              margin={{
                top: 8,
                right: 12,
                left: -18,
                bottom: 0,
              }}
            >

              {/* Chart background grid */}
              <CartesianGrid
                stroke="#eef0f5"
                vertical={false}
              />


              {/* ---------------------------------------
                  7. X-Axis Configuration
              --------------------------------------- */}

              {/* Displays time values along the bottom */}
              <XAxis
                dataKey="time"
                tickLine={false}
                axisLine={false}
                tick={{
                  fontSize: 11,
                  fill: "#94a3b8",
                }}
              />


              {/* ---------------------------------------
                  8. Y-Axis Configuration
              --------------------------------------- */}

              {/* Left axis: Heart rate */}
              <YAxis
                yAxisId="left"
                domain={[60, 100]}
                tickLine={false}
                axisLine={false}
                tick={{
                  fontSize: 11,
                  fill: "#94a3b8",
                }}
              />

              {/* Right axis: Oxygen saturation */}
              <YAxis
                yAxisId="right"
                orientation="right"
                domain={[90, 100]}
                tickLine={false}
                axisLine={false}
                tick={{
                  fontSize: 11,
                  fill: "#94a3b8",
                }}
              />


              {/* ---------------------------------------
                  9. Chart Tooltip
              --------------------------------------- */}

              {/* Shows reading details when hovering over points */}
              <Tooltip />


              {/* ---------------------------------------
                  10. Heart Rate Line
              --------------------------------------- */}

              <Line
                yAxisId="left"
                type="monotone"
                dataKey="heart"
                name="Heart rate (BPM)"
                stroke="#6366f1"
                strokeWidth={2.5}
                dot={{
                  r: 3,
                }}
              />


              {/* ---------------------------------------
                  11. Oxygen Saturation Line
              --------------------------------------- */}

              <Line
                yAxisId="right"
                type="monotone"
                dataKey="oxygen"
                name="SpO₂ (%)"
                stroke="#10b981"
                strokeWidth={2.5}
                dot={{
                  r: 3,
                }}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </Panel>

    </div>
  );
}
