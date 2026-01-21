"use client";

import { useState, useEffect, useRef } from "react";

interface DropdownProps {
    label: string;
    options: string[];
    value: string;
    onChange: (value: string) => void;
}

function Dropdown({ label, options, value, onChange }: DropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    return (
        <div ref={dropdownRef} className="flex flex-col gap-1 relative">
            <label
                className="text-[#848fa5] text-xs xl:text-sm 2xl:text-base font-medium ml-4 xl:ml-6"
                style={{
                    fontFamily: "'Suisse Intl', -apple-system, sans-serif",
                    letterSpacing: "-0.19px"
                }}
            >
                {label}
            </label>
            <div className="relative">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full h-[50px] xl:h-[60px] 2xl:h-[70px] px-4 xl:px-6 rounded-[30px] 2xl:rounded-[60px] border border-gray-300 bg-white text-left flex items-center justify-between transition-all hover:border-[#10344A]/40 focus:outline-none focus:ring-2 focus:ring-[#5AA3F1]"
                >
                    <span
                        className="text-base xl:text-xl 2xl:text-2xl text-[#10344A]"
                        style={{
                            fontFamily: "'Suisse Intl', -apple-system, sans-serif",
                            letterSpacing: "-0.19px"
                        }}
                    >
                        {value}
                    </span>
                    <svg
                        width="17"
                        height="34"
                        viewBox="0 0 17 34"
                        className={`transform transition-transform ${isOpen ? "rotate-180" : ""}`}
                        style={{ transform: `rotate(${isOpen ? "270deg" : "90deg"})` }}
                    >
                        <path
                            d="M6 10L11 17L6 24"
                            stroke="currentColor"
                            strokeWidth="2"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
                {isOpen && (
                    <div className="absolute z-10 w-full mt-2 bg-white border border-gray-300 rounded-[20px] shadow-lg overflow-hidden">
                        {options.map((option) => (
                            <button
                                key={option}
                                onClick={() => {
                                    onChange(option);
                                    setIsOpen(false);
                                }}
                                className="w-full bg-white h-[45px] xl:h-[55px] 2xl:h-[60px] px-4 xl:px-6 text-base xl:text-xl 2xl:text-2xl text-[#10344A] text-left cursor-pointer outline-none hover:bg-gray-50 transition-all font-medium border-b border-gray-100 last:border-b-0"
                                style={{
                                    fontFamily: "'Suisse Intl', -apple-system, sans-serif",
                                    letterSpacing: "-0.5px"
                                }}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

interface SettingsPanelProps {
    profileSeries: string;
    onProfileSeriesChange: (value: string) => void;
    glassPackage: string;
    onGlassPackageChange: (value: string) => void;
    mechanism: string;
    onMechanismChange: (value: string) => void;
}

export default function SettingsPanel({
    profileSeries,
    onProfileSeriesChange,
    glassPackage,
    onGlassPackageChange,
    mechanism,
    onMechanismChange,
}: SettingsPanelProps) {
    return (
        <div className="flex flex-col gap-2 xl:gap-3 2xl:gap-4">
            <Dropdown
                label="Серия профиля"
                options={["Trio 60", "Duo 50", "Uno 40"]}
                value={profileSeries}
                onChange={onProfileSeriesChange}
            />
            <Dropdown
                label="Стеклопакет"
                options={["Стандартный", "Энергосберегающий", "Шумопоглощающий"]}
                value={glassPackage}
                onChange={onGlassPackageChange}
            />
            <Dropdown
                label="Механизм"
                options={["Fornax", "Siegenia", "Roto"]}
                value={mechanism}
                onChange={onMechanismChange}
            />
        </div>
    );
}
