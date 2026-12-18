import { CheckCircle2, Circle, Clock3, Database, ShieldCheck } from "lucide-react";
import { Panel } from "../components/UI.jsx";

const milestones = [
  { title: "React application and page structure", detail: "Vite setup, shared layout, routing and reusable UI components", done: true },
  { title: "Healthcare interface pages", detail: "Dashboard, symptom checker, metrics, drug checker, image review, activity log and vitals", done: true },
  { title: "User registration and login interface", detail: "Signup and login forms connected to the Express authentication API", done: true },
  { title: "MySQL database integration", detail: "MySQL connection pool and users table for account records", done: true },
  { title: "JWT authentication", detail: "Password hashing and token-based login for protected routes", done: true },
  { title: "Live clinical AI integration and validation", detail: "Requires separate model/API integration and clinical validation", done: false },
];

export default function ProgressReport() {
  const completed = milestones.filter((item) => item.done).length;
  const percent = Math.round((completed / milestones.length) * 100);
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-indigo-600">PROJECT DOCUMENTATION</p>
        <h1 className="mt-1 text-3xl font-extrabold text-slate-900">Progress Report</h1>
        <p className="mt-2 text-sm text-slate-500">A summary of the current ApexHealth AI development work.</p>
      </div>
      <Panel className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-500">Implementation checklist</p>
            <p className="mt-1 text-3xl font-extrabold text-slate-900">{completed} of {milestones.length} milestones</p>
          </div>
          <div className="rounded-2xl bg-indigo-50 p-4 text-center">
            <p className="text-2xl font-extrabold text-indigo-700">{percent}%</p>
            <p className="text-xs font-semibold text-indigo-600">Checklist complete</p>
          </div>
        </div>
        <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-indigo-600" style={{ width: `${percent}%` }} />
        </div>
      </Panel>
      <Panel className="p-6">
        <h2 className="text-lg font-bold text-slate-900">Development milestones</h2>
        <div className="mt-5 space-y-5">
          {milestones.map((item) => (
            <div key={item.title} className="flex gap-3">
              {item.done ? <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" size={21} /> : <Circle className="mt-0.5 shrink-0 text-slate-400" size={21} />}
              <div>
                <p className="font-semibold text-slate-800">{item.title}</p>
                <p className="mt-1 text-sm leading-6 text-slate-500">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </Panel>
      <div className="grid gap-4 md:grid-cols-3">
        <Panel className="p-5">
          <ShieldCheck className="text-indigo-600" size={22} />
          <h3 className="mt-3 font-bold text-slate-800">Security</h3>
          <p className="mt-1 text-sm text-slate-500">Passwords are hashed and login uses JWT tokens.</p>
        </Panel>
        <Panel className="p-5">
          <Database className="text-indigo-600" size={22} />
          <h3 className="mt-3 font-bold text-slate-800">Database</h3>
          <p className="mt-1 text-sm text-slate-500">MySQL stores registered user account details.</p>
        </Panel>
        <Panel className="p-5">
          <Clock3 className="text-indigo-600" size={22} />
          <h3 className="mt-3 font-bold text-slate-800">Next phase</h3>
          <p className="mt-1 text-sm text-slate-500">Connect and validate any real AI models and clinical data services.</p>
        </Panel>
      </div>
      <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800">
        Note: This progress page reports software implementation status only. The healthcare pages currently contain demonstration/sample content and must not be used for diagnosis or treatment.
      </p>
    </div>
  );
}
