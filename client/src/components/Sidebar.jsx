import { Link } from "react-router-dom";

export default function Sidebar({ open, onSelectCategory, activeCategory }) {
  const categories = ["All", "Music", "Gaming", "Education", "News", "Sports"];

  return (
    <aside
      className={`bg-white w-56 p-4 border-r h-screen overflow-y-auto 
      ${open ? "block" : "hidden md:block"}`}
    >
      <ul className="space-y-2">
        {categories.map((cat) => (
          <li key={cat}>
            <button
              onClick={() => onSelectCategory(cat)}
              className={`w-full text-left px-2 py-2 rounded 
                ${
                  activeCategory === cat
                    ? "bg-gray-200 font-semibold"
                    : "hover:bg-gray-100"
                }`}
            >
              {cat}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
