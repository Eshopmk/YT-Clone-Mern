export default function Filters({ active, onChange }) {
  const options = ["All","Education","Gaming","Music","Sports","News","Comedy"];
  return (
    <div className="p-3 overflow-auto">
      <div className="flex gap-2">
        {options.map((o) => (
          <button key={o} onClick={() => onChange(o)} className={`px-3 py-1 rounded-full border ${active===o ? "bg-black text-white" : "bg-white"}`}>{o}</button>
        ))}
      </div>
    </div>
  );
}
