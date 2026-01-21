"use client";

interface CheckboxesProps {
  label: string;
  options: { id: string; label: string }[];
  selected: string[];
  onToggle: (id: string) => void;
}

export default function Checkboxes({
  label,
  options,
  selected,
  onToggle,
}: CheckboxesProps) {
  return (
    <div className="flex flex-col gap-2 2xl:gap-3">
      <label className="text-[#10344A] text-sm xl:text-lg 2xl:text-xl font-semibold ml-2">
        {label}
      </label>
      <div className="flex flex-wrap gap-2 xl:gap-4 2xl:gap-5">
        {options.map((option) => {
          const isSelected = selected.includes(option.id);
          return (
            <label
              key={option.id}
              className="flex items-center gap-[10px] cursor-pointer group"
              onClick={() => onToggle(option.id)}
            >
              <div
                className={`w-5 h-5 xl:w-6 xl:h-6 2xl:w-[30px] 2xl:h-[30px] rounded-full flex items-center justify-center transition-all ${isSelected ? "bg-[#10344A]" : "bg-white border-2 border-gray-300"
                  }`}
              >
                {isSelected && (
                  <svg width="12" height="9" viewBox="0 0 14 10" fill="none" className="w-3 h-3 xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4">
                    <path
                      d="M1.5 5.5L5 9L12.5 1.5"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
              <span className="text-xs xl:text-base 2xl:text-[18px] font-medium text-[#10344A]">
                {option.label}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
