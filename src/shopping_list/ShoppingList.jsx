import { useState, useMemo, useEffect, useCallback } from "react";

const items = [
  "Apples",
  "Bananas",
  "Strawberries",
  "Blueberries",
  "Mangoes",
  "Pineapple",
  "Lettuce",
  "Broccoli",
  "Paper Towels",
  "Dish Soap",
];

let prevToggleItem = null;

const ShoppingList = () => {
  const [query, setQuery] = useState("");
  const [selectedItems, setSelectedItems] = useState([]);

  const filteredItems = useMemo(() => {
    console.log("Filtering items...");
    return items.filter((item) =>
      item.toLowerCase().includes(query.toLowerCase()),
    );
  }, [query]);

  const toggleItem = useCallback(
    (item) => {
      setSelectedItems((prev) =>
        prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item],
      );
    },
    [setSelectedItems],
  );

  useEffect(() => {
    if (prevToggleItem !== toggleItem) {
      console.log("New toggleItem function");
      prevToggleItem = toggleItem;
    } else {
      console.log("Current toggleItem function");
    }
  }, [toggleItem]);

  return (
    <div className="min-h-screen bg-[#121214] text-[#e1e1e6] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#1a1a1e] rounded-xl p-6 shadow-xl border border-[#29292e]">
        <h1 className="text-2xl font-bold text-[#f1be32] text-center mb-6 tracking-wide">
          Shopping List
        </h1>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col gap-2">
            <label
              htmlFor="search"
              className="text-sm font-medium text-[#a8a8b3]"
            >
              Search for an item:
            </label>
            <input
              type="search"
              id="search"
              placeholder="Search..."
              aria-describedby="search-description"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-[#121214] border border-[#29292e] rounded-lg px-4 py-3 text-base text-[#e1e1e6] placeholder-[#505059] focus:outline-none focus:border-[#f1be32] transition-colors"
            />
            <p id="search-description" className="text-xs text-[#a8a8b3] mt-1">
              Type to filter the list below:
            </p>
          </div>

          <ul className="mt-2 max-h-64 overflow-y-auto pr-1 flex flex-col gap-2 scrollbar-thin scrollbar-thumb-[#29292e]">
            {filteredItems.map((item) => {
              const isChecked = selectedItems.includes(item);
              return (
                <li
                  className="flex items-center bg-[#121214] border border-[#29292e] rounded-lg p-3 hover:border-[#323238] transition-all"
                  key={item}
                  style={{
                    textDecoration: isChecked ? "line-through" : "none",
                  }}
                >
                  <label className="flex items-center gap-3 w-full cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleItem(item)}
                      className="w-5 h-5 accent-[#f1be32] cursor-pointer rounded border-[#29292e] bg-[#121214]"
                    />
                    {item}
                  </label>
                </li>
              );
            })}
          </ul>
        </form>
      </div>
    </div>
  );
};

export default ShoppingList;
