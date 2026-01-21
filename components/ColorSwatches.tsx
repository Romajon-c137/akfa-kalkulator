"use client";

interface ColorSwatchesProps {
    label: string;
    colors: { id: string; color: string; name: string; texture?: string }[];
    selected: string;
    onSelect: (id: string) => void;
}

export default function ColorSwatches({
    label,
    colors,
    selected,
    onSelect,
}: ColorSwatchesProps) {
    return (
        <div className="flex flex-col gap-2 2xl:gap-4">
            <label
                className="text-[#10344A] text-sm xl:text-lg 2xl:text-xl font-semibold ml-2"
                style={{
                    fontFamily: "'Suisse Intl', -apple-system, sans-serif",
                    letterSpacing: "-0.19px"
                }}
            >
                {label}
            </label>
            <div className="flex gap-3">
                {colors.map((colorItem) => (
                    <button
                        key={colorItem.id}
                        onClick={() => onSelect(colorItem.id)}
                        className={`w-8 h-8 xl:w-10 xl:h-10 2xl:w-[45px] 2xl:h-[45px] rounded-full cursor-pointer transition-all relative overflow-hidden ${selected === colorItem.id
                            ? "ring-2 ring-[#10344A] ring-offset-2"
                            : "ring-1 ring-gray-200 hover:ring-2 hover:ring-[#10344A]/40 hover:ring-offset-1"
                            }`}
                        style={{
                            backgroundColor: colorItem.color,
                            backgroundImage: colorItem.texture ? `url(${colorItem.texture})` : "none",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            border: colorItem.color === "#FFFFFF" && !colorItem.texture ? "1px solid #E5E7EB" : "none"
                        }}
                        title={colorItem.name}
                    />
                ))}
            </div>
        </div>
    );
}
