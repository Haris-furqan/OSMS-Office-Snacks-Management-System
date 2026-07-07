import { useState, useEffect, useRef } from "react";

export default function Dropdown({
  items = [],
  placeholder = "Select...",
  labelKey = "label",
  valueKey = "value",
  subKey = null,
  accentColor = "#7C3AED",
  onChange = () => {},
}) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [closing, setClosing] = useState(false);
  const [search, setSearch] = useState("");
  const wrapperRef = useRef(null);
  const searchRef = useRef(null);

  const filtered = items.filter((item) =>
    String(item[labelKey]).toLowerCase().includes(search.toLowerCase())
  );

  const handleToggle = () => (open ? handleClose() : setOpen(true));

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
      setSearch("");
    }, 160);
  };

  const handleSelect = (item) => {
    setSelected(item);
    onChange(item[valueKey], item);
    handleClose();
  };

  useEffect(() => {
    if (open && searchRef.current) searchRef.current.focus();
  }, [open]);

  useEffect(() => {
    const handler = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target))
        handleClose();
    };
    if (open) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const initials = selected
    ? String(selected[labelKey])
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : null;

  return (
    <div ref={wrapperRef} className="relative w-72 select-none">
      {/* Trigger */}
      <button
        onClick={handleToggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border-2 transition-all duration-200 cursor-pointer"
        style={{
          background: open ? `${accentColor}10` : "#fff",
          borderColor: open ? accentColor : "#e5e7eb",
          boxShadow: open ? `0 0 0 4px ${accentColor}20` : "none",
        }}
      >
        <div className="flex items-center gap-3 min-w-0">
          {selected ? (
            <>
              <span
                className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                style={{ background: accentColor }}
              >
                {initials}
              </span>
              <div className="text-left min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate leading-tight">
                  {selected[labelKey]}
                </p>
                {subKey && selected[subKey] && (
                  <p className="text-xs font-medium truncate leading-tight" style={{ color: accentColor }}>
                    {selected[subKey]}
                  </p>
                )}
              </div>
            </>
          ) : (
            <>
             
              <span className="text-sm text-gray-400 font-medium">{placeholder}</span>
            </>
          )}
        </div>
        <svg
          width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke={open ? accentColor : "#9ca3af"} strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round"
          className="flex-shrink-0 transition-transform duration-300"
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transitionTimingFunction: "cubic-bezier(0.34,1.56,0.64,1)",
          }}
        >
          <path d="m6 9 6 6 6-6"/>
        </svg>
      </button>

      {/* Menu */}
      {open && (
        <div
          className="absolute left-0 right-0 mt-2 rounded-2xl overflow-hidden z-50 border-2"
          style={{
            background: "#fff",
            borderColor: accentColor,
            boxShadow: `0 16px 40px ${accentColor}25, 0 4px 12px rgba(0,0,0,0.08)`,
            transformOrigin: "top",
            animation: closing
              ? "ddClose 0.16s ease-in forwards"
              : "ddOpen 0.22s cubic-bezier(0.34,1.56,0.64,1) forwards",
          }}
        >
          {/* Search */}
          <div className="p-2 border-b" style={{ borderColor: `${accentColor}20` }}>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ background: `${accentColor}08` }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                ref={searchRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none border-none"
              />
              {search && (
                <button onClick={() => setSearch("")} className="text-gray-400 hover:text-gray-600 leading-none">
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Items */}
          <ul role="listbox" className="max-h-56 overflow-y-auto p-1.5 list-none m-0">
            {filtered.length === 0 ? (
              <li className="px-4 py-3 text-sm text-gray-400 text-center">No results found</li>
            ) : (
              filtered.map((item, i) => {
                const isSelected = selected?.[valueKey] === item[valueKey];
                const label = String(item[labelKey]);
                const sub = subKey ? item[subKey] : null;
                const avatar = label.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

                return (
                  <li
                    key={item[valueKey]}
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(item)}
                    style={{
                      animationDelay: `${i * 0.03}s`,
                      animation: "ddItemSlide 0.18s ease both",
                      background: isSelected ? `${accentColor}12` : "transparent",
                    }}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors duration-100 hover:bg-gray-50"
                    onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.background = `${accentColor}08`; }}
                    onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.background = "transparent"; }}
                  >
                    <span
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                      style={{ background: isSelected ? accentColor : `${accentColor}40` }}
                    >
                      {avatar}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate leading-tight">{label}</p>
                      {sub && (
                        <p className="text-xs text-gray-400 truncate leading-tight">{sub}</p>
                      )}
                    </div>
                    {isSelected && (
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                        style={{ background: accentColor }}
                      >
                        ✓
                      </span>
                    )}
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}

      <style>{`
        @keyframes ddOpen {
          from { transform: scaleY(0.8) translateY(-8px); opacity: 0; }
          to   { transform: scaleY(1)   translateY(0);    opacity: 1; }
        }
        @keyframes ddClose {
          from { transform: scaleY(1)   translateY(0);    opacity: 1; }
          to   { transform: scaleY(0.8) translateY(-8px); opacity: 0; }
        }
        @keyframes ddItemSlide {
          from { transform: translateX(-8px); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
      `}</style>
    </div>
  );
}