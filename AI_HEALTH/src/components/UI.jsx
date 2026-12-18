
// Reusable UI building blocks (badges, cards, headings, and statistics).

import { cx } from "../utils.js";

// Reusable Panel Component
export function Panel({ children, className = "" }) {
  return (
    <section
      className={cx(
        "rounded-2xl border border-slate-200/80 bg-white shadow-sm",
        className
      )}
    >
      {children}
    </section>
  );
}

// Reusable Badge Component
export function Badge({ children, tone = "slate" }) {
  const styles = {
    red: "bg-red-50 text-red-700 ring-red-200",
    amber: "bg-amber-50 text-amber-700 ring-amber-200",
    green: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    blue: "bg-blue-50 text-blue-700 ring-blue-200",
    slate: "bg-slate-100 text-slate-600 ring-slate-200",
    indigo: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  };

  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset",
        styles[tone] || styles.slate
      )}
    >
      {children}
    </span>
  );
}

// Reusable Page Heading Component
export function PageHeading({
  eyebrow,
  title,
  description,
  action
}) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

      <div>
        {eyebrow && (
          <p className="mb-1 text-xs font-bold uppercase tracking-[.16em] text-indigo-600">
            {eyebrow}
          </p>
        )}

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[30px]">
          {title}
        </h1>

        {description && (
          <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-500">
            {description}
          </p>
        )}
      </div>

      {action}

    </div>
  );
}

// Reusable Statistics Card Component
export function StatCard({
  label,
  value,
  note,
  icon: Icon,
  tone = "indigo"
}) {
  const toneStyles = {
    indigo: "bg-indigo-50 text-indigo-600",
    emerald: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
    sky: "bg-sky-50 text-sky-600",
  };

  return (
    <Panel className="p-5">

      <div className="flex items-start justify-between gap-3">

        <div>
          <p className="text-sm font-medium text-slate-500">
            {label}
          </p>

          <p className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            {value}
          </p>
        </div>

        {Icon && (
          <div className={cx("rounded-xl p-3", toneStyles[tone] || toneStyles.indigo)}>
            <Icon size={21} />
          </div>
        )}

      </div>

      {note && (
        <p className="mt-4 text-xs text-slate-500">
          {note}
        </p>
      )}

    </Panel>
  );
}
