
// =====================================================
// Drug Interaction Checker Demo
// Demonstrates a frontend-only medication interaction
// checking interface using predefined sample rules.
// =====================================================

// Import React useState hook
import { useState } from "react";

// Import icons from Lucide React
import {
  AlertTriangle,
  Pill,
  ShieldCheck,
} from "lucide-react";

// Import reusable UI components
import {
  Badge,
  PageHeading,
  Panel,
} from "../components/UI.jsx";


// =====================================================
// Main DrugChecker Component
// =====================================================

export default function DrugChecker() {

  // ---------------------------------------------------
  // 1. State Management
  // ---------------------------------------------------

  // Selected medication A
  const [a, setA] = useState("aspirin");

  // Selected medication B
  const [b, setB] = useState("ibuprofen");

  // Stores the interaction checking result
  const [result, setResult] = useState(null);


  // ---------------------------------------------------
  // 2. Medication Options
  // ---------------------------------------------------

  // Available options for the first medication
  const optionsA = [
    ["aspirin", "Aspirin"],
    ["warfarin", "Warfarin"],
    ["metformin", "Metformin"],
    ["ciprofloxacin", "Ciprofloxacin"],
  ];

  // Available options for the second medication
  const optionsB = [
    ["ibuprofen", "Ibuprofen"],
    ["paracetamol", "Paracetamol"],
    ["antacid", "Magnesium antacid"],
    ["amiodarone", "Amiodarone"],
  ];


  // ---------------------------------------------------
  // 3. Drug Interaction Checking Function
  // ---------------------------------------------------

  function check() {

    // Check predefined sample interaction rules
    const high =
      (a === "aspirin" && b === "ibuprofen") ||
      (a === "warfarin" && b === "ibuprofen") ||
      (a === "warfarin" && b === "amiodarone");

    // Store the result based on the selected medications
    setResult({
      high,

      // Display an appropriate message
      text: high
        ? "A potential interaction is flagged by this simplified demo. Ask a pharmacist or prescriber to review the combination and your individual circumstances."
        : "This demo has no rule for this pair. That does not mean the combination is safe; check a trusted interaction database or ask a pharmacist.",
    });
  }


  // ---------------------------------------------------
  // 4. Main User Interface
  // ---------------------------------------------------

  return (
    <div>

      {/* Page heading */}
      <PageHeading
        eyebrow="Medication interface"
        title="Drug interaction demo"
        description="Choose two sample medicines and view a simplified example response."
      />


      {/* Main medication checker panel */}
      <Panel className="p-5 sm:p-7">

        {/* ---------------------------------------------
            5. Panel Header
        --------------------------------------------- */}

        <div className="mb-5 flex items-center gap-3">

          {/* Medication icon */}
          <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
            <Pill size={22} />
          </div>

          {/* Panel title and description */}
          <div>
            <h2 className="font-bold text-slate-900">
              Compare medications
            </h2>

            <p className="text-sm text-slate-500">
              This is not a complete drug interaction checker.
            </p>
          </div>

        </div>


        {/* ---------------------------------------------
            6. Medication Selection
        --------------------------------------------- */}

        <div className="grid gap-4 md:grid-cols-2">

          {/* Medication A dropdown */}
          <label className="text-sm font-semibold text-slate-700">

            Medication A

            <select
              value={a}
              onChange={(e) => {
                setA(e.target.value);

                // Clear previous result when selection changes
                setResult(null);
              }}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm font-normal outline-none focus:border-indigo-400"
            >

              {/* Generate medication options dynamically */}
              {optionsA.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}

            </select>

          </label>


          {/* Medication B dropdown */}
          <label className="text-sm font-semibold text-slate-700">

            Medication B

            <select
              value={b}
              onChange={(e) => {
                setB(e.target.value);

                // Clear previous result when selection changes
                setResult(null);
              }}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm font-normal outline-none focus:border-indigo-400"
            >

              {/* Generate medication options dynamically */}
              {optionsB.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}

            </select>

          </label>

        </div>


        {/* ---------------------------------------------
            7. Check Interaction Button
        --------------------------------------------- */}

        <button
          onClick={check}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white hover:bg-indigo-700 sm:w-auto"
        >
          <Pill size={17} />
          Check sample rule
        </button>


        {/* ---------------------------------------------
            8. Display Interaction Result
        --------------------------------------------- */}

        {result && (

          <div
            className={`mt-5 rounded-2xl border p-5 ${
              result.high
                ? "border-red-200 bg-red-50"
                : "border-amber-200 bg-amber-50"
            }`}
          >

            {/* Result heading and status icon */}
            <div className="flex items-center gap-2">

              {result.high ? (
                <AlertTriangle
                  size={20}
                  className="text-red-600"
                />
              ) : (
                <ShieldCheck
                  size={20}
                  className="text-amber-600"
                />
              )}

              {/* Result status */}
              <p
                className={`font-bold ${
                  result.high
                    ? "text-red-800"
                    : "text-amber-800"
                }`}
              >
                {result.high
                  ? "Potential interaction flagged"
                  : "No rule found in this demo"}
              </p>

            </div>


            {/* Result description */}
            <p
              className={`mt-2 text-sm leading-6 ${
                result.high
                  ? "text-red-800"
                  : "text-amber-900"
              }`}
            >
              {result.text}
            </p>

          </div>

        )}


        {/* ---------------------------------------------
            9. Medication Safety Warning
        --------------------------------------------- */}

        <div className="mt-6 rounded-xl bg-slate-50 p-4 text-xs leading-5 text-slate-600">

          {/* Safety badge */}
          <Badge tone="amber">
            Safety note
          </Badge>

          {/* Important medical disclaimer */}
          <p className="mt-2">
            Never start, stop, or combine medication based on this
            demo. Verify combinations with a pharmacist or prescriber.
          </p>

        </div>

      </Panel>

    </div>
  );
}
