
// Shared demo data and helper functions used by multiple pages and components.

// Combines CSS class names and ignores empty values.
export const cx = (...classes) => classes.filter(Boolean).join(" ");

// Sidebar navigation links.
export const navItems = [
  { id: "dashboard", label: "Overview", path: "/", iconName: "LayoutDashboard" },
  { id: "symptoms", label: "Symptom checker", path: "/symptoms", iconName: "Stethoscope" },
  { id: "drug", label: "Drug interaction demo", path: "/drug-checker", iconName: "Pill" },
  { id: "radiology", label: "Image review demo", path: "/image-review", iconName: "Microscope" },
  { id: "vitals", label: "Vitals demo", path: "/vitals", iconName: "Waves" },
];

// Static example records used to make the dashboard look populated.
export const sampleCases = [
  {
    id: "PX-8091",
    symptom: "Chest discomfort, breathlessness",
    risk: "High",
    score: 88,
    condition: "Needs urgent clinical review"
  },
  {
    id: "PX-8092",
    symptom: "Fever, productive cough",
    risk: "Medium",
    score: 64,
    condition: "Respiratory symptoms"
  },
  {
    id: "PX-8093",
    symptom: "Headache, light sensitivity",
    risk: "Low",
    score: 21,
    condition: "Headache symptoms"
  },
];

// Example chart points.
export const chartData = [
  { time: "10:00", heart: 72, oxygen: 97 },
  { time: "10:05", heart: 75, oxygen: 98 },
  { time: "10:10", heart: 80, oxygen: 97 },
  { time: "10:15", heart: 78, oxygen: 98 },
  { time: "10:20", heart: 82, oxygen: 99 },
  { time: "10:25", heart: 76, oxygen: 98 },
  { time: "10:30", heart: 78, oxygen: 98 },
];

// Available symptoms.
export const symptoms = [
  ["fever", "High fever"],
  ["cough", "Dry cough"],
  ["fatigue", "Fatigue"],
  ["chest", "Chest discomfort"],
  ["headache", "Headache"],
  ["breathless", "Shortness of breath"],
];
