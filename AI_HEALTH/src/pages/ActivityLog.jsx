
// // Import React's useState hook to manage activity logs
// import { useState } from "react";

// // Import icons from Lucide React
// import { ClipboardCheck, Trash2 } from "lucide-react";

// // Import reusable UI components
// import { Badge, PageHeading, Panel } from "../components/UI.jsx";


// // Activity Log Component
// export default function ActivityLog() {

//   // Store activity logs in React state
//   // These are temporary demo entries and reset when the page refreshes
//   const [logs, setLogs] = useState([
//     {
//       time: "Just now",
//       action: "Public demo opened",
//       detail: "Guest session — no account required",
//     },
//     {
//       time: "Sample",
//       action: "Navigation ready",
//       detail: "Independent page routes are enabled",
//     },
//   ]);

//   // Function to clear all activity logs
//   const clearLogs = () => {
//     setLogs([]);
//   };

//   return (
//     <div>

//       {/* Page heading and clear log button */}
//       <PageHeading
//         eyebrow="Browser session"
//         title="Activity log"
//         description="A small local example of how recent interactions could be listed."
//         action={
//           <button
//             onClick={clearLogs}
//             className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
//           >
//             <Trash2 size={14} />
//             Clear log
//           </button>
//         }
//       />

//       {/* Main activity log panel */}
//       <Panel className="p-5 sm:p-6">

//         {/* Panel heading with icon and description */}
//         <div className="mb-5 flex items-center gap-3">

//           <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
//             <ClipboardCheck size={21} />
//           </div>

//           <div>
//             <h2 className="font-bold text-slate-900">
//               Recent events
//             </h2>

//             <p className="text-sm text-slate-500">
//               Stored in React state only; refreshing resets this list.
//             </p>
//           </div>

//         </div>

//         {/* Activity log table */}
//         <div className="overflow-x-auto">

//           <table className="w-full min-w-[520px] text-left text-sm">

//             {/* Table headings */}
//             <thead>
//               <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
//                 <th className="pb-3 pr-4">Time</th>
//                 <th className="pb-3 pr-4">Actor</th>
//                 <th className="pb-3 pr-4">Event</th>
//                 <th className="pb-3">Details</th>
//               </tr>
//             </thead>

//             {/* Table body */}
//             <tbody>

//               {/* Display each activity log */}
//               {logs.map((log, index) => (
//                 <tr
//                   key={`${log.time}-${index}`}
//                   className="border-b border-slate-50 last:border-0"
//                 >

//                   <td className="py-4 pr-4 text-slate-500">
//                     {log.time}
//                   </td>

//                   <td className="py-4 pr-4">
//                     <Badge>Guest</Badge>
//                   </td>

//                   <td className="py-4 pr-4 font-semibold text-slate-800">
//                     {log.action}
//                   </td>

//                   <td className="py-4 text-slate-500">
//                     {log.detail}
//                   </td>

//                 </tr>
//               ))}

//             </tbody>

//           </table>

//           {/* Show message when there are no activity logs */}
//           {logs.length === 0 && (
//             <p className="py-10 text-center text-sm text-slate-400">
//               No events in this session.
//             </p>
//           )}

//         </div>

//         {/* Security and prototype information */}
//         <p className="mt-5 rounded-xl bg-amber-50 p-4 text-xs leading-5 text-amber-800">
//           Prototype only: this is not a secure, immutable, or HIPAA-compliant audit system.
//         </p>

//       </Panel>

//     </div>
//   );
// }
