"use client";

export default function Tabs({
  tabs,
  active,
  onChange,
}: {
  tabs: { id: string; label: string; description?: string }[];
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="kz-tabs">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={tab.id === active ? "kz-tab kz-tab-active" : "kz-tab"}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
