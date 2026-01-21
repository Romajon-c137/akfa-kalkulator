"use client";

interface WindowTypeSelectorProps {
  selected: number;
  onSelect: (type: number) => void;
  isDoor?: boolean;
  isMobile?: boolean;
}

const windowTypes = [
  { id: 1, label: "Одностворчатое", labelDoor: "Одностворчатое" },
  { id: 2, label: "Двухстворчатое", labelDoor: "Двухстворчатое" },
  { id: 3, label: "Трёхстворчатое", labelDoor: null },
];

export default function WindowTypeSelector({
  selected,
  onSelect,
  isDoor = false,
  isMobile = false,
}: WindowTypeSelectorProps) {
  const filteredTypes = windowTypes.filter(type => !(isDoor && type.id === 3));

  if (isMobile) {
    // Mobile layout: large square elements with labels on right
    return (
      <div className="flex flex-col flex-1 gap-3">
        {filteredTypes.map((type) => {
          const label = isDoor ? type.labelDoor : type.label;
          if (!label) return null;

          return (
            <div
              key={type.id}
              className="flex-1 flex items-center gap-4"
            >
              {/* Large square window icon */}
              <button
                onClick={() => onSelect(type.id)}
                className={`aspect-square h-full min-h-[70px] rounded-xl transition-all ${selected === type.id
                    ? "border-2 border-[#10344A] bg-white shadow-sm"
                    : "border border-gray-200 bg-white hover:border-gray-300"
                  }`}
                style={{
                  backgroundImage: type.id === 1
                    ? `url(${isDoor ? '/door-1.svg?v=2' : '/window-1.svg?v=2'})`
                    : type.id === 2
                      ? `url(${isDoor ? '/door-2.svg?v=2' : '/window-2.svg?v=2'})`
                      : "url(/window-3.svg?v=2)",
                  backgroundSize: "70%",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center"
                }}
              />
              {/* Label on the right */}
              <span
                className="text-sm font-medium text-[#10344A]"
                style={{
                  fontFamily: "'Suisse Intl', -apple-system, sans-serif",
                  letterSpacing: "-0.14px"
                }}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  // Desktop layout: vertical stack with labels on top
  return (
    <div className="flex flex-col gap-3 xl:gap-4 2xl:gap-6">
      {filteredTypes.map((type) => {
        const label = isDoor ? type.labelDoor : type.label;
        if (!label) return null;

        return (
          <div key={type.id} className="flex flex-col gap-1 xl:gap-2">
            <label
              htmlFor={`window-${type.id}`}
              className="text-xs xl:text-sm 2xl:text-lg font-semibold text-[#10344A]"
              style={{
                fontFamily: "'Suisse Intl', -apple-system, sans-serif",
                letterSpacing: "-0.14px"
              }}
            >
              {label}
            </label>
            <input
              type="radio"
              id={`window-${type.id}`}
              name="window-type"
              checked={selected === type.id}
              onChange={() => onSelect(type.id)}
              className={`h-[60px] xl:h-[80px] 2xl:h-[120px] w-full rounded-lg border-2 p-2 cursor-pointer appearance-none transition-all ${selected === type.id
                  ? "border-[#10344A]"
                  : "border-gray-300 hover:border-gray-400"
                }`}
              style={{
                backgroundImage: type.id === 1
                  ? `url(${isDoor ? '/door-1.svg?v=2' : '/window-1.svg?v=2'})`
                  : type.id === 2
                    ? `url(${isDoor ? '/door-2.svg?v=2' : '/window-2.svg?v=2'})`
                    : "url(/window-3.svg?v=2)",
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center"
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
