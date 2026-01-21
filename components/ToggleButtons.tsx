"use client";

interface ToggleButtonsProps {
    options: string[];
    selected: string;
    onSelect: (option: string) => void;
}

export default function ToggleButtons({
    options,
    selected,
    onSelect,
}: ToggleButtonsProps) {
    return (
        <div className="flex gap-[10px]">
            {options.map((option) => (
                <button
                    key={option}
                    onClick={() => onSelect(option)}
                    className={`flex-1 h-12 2xl:h-[70px] rounded-[60px] flex items-center justify-center text-sm xl:text-lg 2xl:text-2xl font-medium transition-all duration-300 z-10 ${selected === option
                        ? "bg-[#10344A] text-white border border-[#10344A]"
                        : "bg-transparent border border-[#10344A] text-[#10344A] hover:opacity-90"
                        }`}
                    style={{
                        fontFamily: "'Suisse Intl', -apple-system, sans-serif",
                        letterSpacing: "-0.19px"
                    }}
                >
                    {option}
                </button>
            ))}
        </div>
    );
}
