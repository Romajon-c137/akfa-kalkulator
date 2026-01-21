"use client";

import { useState } from "react";

export default function ContactForm({ onSubmit }: { onSubmit: (data: { name: string, phone: string }) => void }) {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({ name, phone });
        alert(`Спасибо, ${name}! Мы свяжемся с вами в ближайшее время.`);
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2 xl:gap-3 2xl:gap-4">
            <input
                type="text"
                placeholder="Имя"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white h-[50px] xl:h-[60px] 2xl:h-[70px] rounded-[30px] 2xl:rounded-[60px] px-4 xl:px-6 text-base xl:text-xl 2xl:text-2xl text-[#10344A] placeholder-gray-400 outline-none border border-gray-300 focus:ring-2 focus:ring-[#10344A]/20 transition-all font-medium"
                style={{
                    fontFamily: "'Suisse Intl', -apple-system, sans-serif",
                    letterSpacing: "-0.5px"
                }}
                required
            />
            <input
                type="tel"
                placeholder="Телефон"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-white h-[50px] xl:h-[60px] 2xl:h-[70px] rounded-[30px] 2xl:rounded-[60px] px-4 xl:px-6 text-base xl:text-xl 2xl:text-2xl text-[#10344A] placeholder-gray-400 outline-none border border-gray-300 focus:ring-2 focus:ring-[#10344A]/20 transition-all font-medium"
                style={{
                    fontFamily: "'Suisse Intl', -apple-system, sans-serif",
                    letterSpacing: "-0.5px"
                }}
                required
            />
            <button
                type="submit"
                className="w-full bg-[#10344A] h-[50px] xl:h-[60px] 2xl:h-[70px] rounded-[30px] 2xl:rounded-[60px] text-white text-base xl:text-xl 2xl:text-2xl font-medium hover:bg-[#1a4b66] transition-colors"
                style={{
                    fontFamily: "'Suisse Intl', -apple-system, sans-serif",
                    letterSpacing: "-0.5px"
                }}
            >
                Отправить
            </button>
        </form>
    );
}
