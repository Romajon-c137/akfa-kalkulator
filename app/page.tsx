"use client";

import { useState, useRef } from "react";
import WindowTypeSelector from "@/components/WindowTypeSelector";
import ToggleButtons from "@/components/ToggleButtons";
import SettingsPanel from "@/components/SettingsPanel";
import ColorSwatches from "@/components/ColorSwatches";
import Checkboxes from "@/components/Checkboxes";
import WindowVisualization from "@/components/WindowVisualization";
import ContactForm from "@/components/ContactForm";

const laminationColors = [
  { id: "texture01", color: "#6B4423", name: "Темный", texture: "/texture/texture01.png" },
  { id: "texture02", color: "#1C1C1C", name: "Черный", texture: "/texture/texture02.png" },
  { id: "texture03", color: "#FFFFFF", name: "Белый", texture: "/texture/texture03.png" },
  { id: "texture04", color: "#8B5A2B", name: "Коричневый", texture: "/texture/texture04.png" },
  { id: "texture05", color: "#C9A87C", name: "Бежевый", texture: "/texture/texture05.png" },
];

const hardwareColors = [
  { id: "dark-brown", color: "#6B4423", name: "Темный" },
  { id: "black", color: "#1C1C1C", name: "Черный" },
  { id: "white", color: "#FFFFFF", name: "Белый" },
  { id: "brown", color: "#8B5A2B", name: "Коричневый" },
  { id: "beige", color: "#C9A87C", name: "Бежевый" },
];

const accessories = [
  { id: "sill", label: "Подоконник" },
  { id: "net", label: "Москитная сетка" },
  { id: "drip", label: "Отлив" },
];

const slidesTitles = [
  "Виберите тип",
  "Количество створок",
  "Настройки",
  "Оставить заявку"
];

export default function Home() {
  const [windowType, setWindowType] = useState(1);
  const [productType, setProductType] = useState("Окна");
  const [materialType, setMaterialType] = useState("ПВХ");
  const [profileSeries, setProfileSeries] = useState("Trio 60");
  const [glassPackage, setGlassPackage] = useState("Стандартный");
  const [mechanism, setMechanism] = useState("Fornax");
  const [lamination, setLamination] = useState("texture03");
  const [hardwareColor, setHardwareColor] = useState("white");
  const [selectedAccessories, setSelectedAccessories] = useState<string[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [height, setHeight] = useState(2200);
  const [width, setWidth] = useState(2200);
  const sliderRef = useRef<HTMLDivElement>(null);

  const MIN_SIZE = 500;
  const MAX_SIZE = 2200;

  const handleAccessoryToggle = (id: string) => {
    setSelectedAccessories((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleProductTypeChange = (type: string) => {
    setProductType(type);
    if (type === "Двери" && windowType === 3) {
      setWindowType(1);
    }
  };

  const selectedTexture = laminationColors.find(c => c.id === lamination)?.texture;
  const isDoor = productType === "Двери";

  const handleScroll = () => {
    if (sliderRef.current) {
      const scrollLeft = sliderRef.current.scrollLeft;
      const slideWidth = sliderRef.current.clientWidth;
      const newSlide = Math.round(scrollLeft / slideWidth);
      setCurrentSlide(newSlide);
    }
  };

  const handleFinalSubmit = (contactData: { name: string, phone: string }) => {
    const fullData = {
      contact: contactData,
      configuration: {
        product: productType,
        material: materialType,
        type: windowType === 1 ? "Одностворчатое" : windowType === 2 ? "Двухстворчатое" : "Трёхстворчатое",
        dimensions: { width, height },
        series: profileSeries,
        glass: glassPackage,
        mechanism: mechanism,
        lamination: laminationColors.find(c => c.id === lamination)?.name || lamination,
        hardwareColor: hardwareColors.find(c => c.id === hardwareColor)?.name || hardwareColor,
        accessories: selectedAccessories.map(id => accessories.find(a => a.id === id)?.label || id)
      }
    };
    console.log("FINAL_DATA_COLLECTED:", fullData);
  };

  const scrollToSlide = (index: number) => {
    if (sliderRef.current) {
      const slideWidth = sliderRef.current.clientWidth;
      sliderRef.current.scrollTo({
        left: index * slideWidth,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* MOBILE VERSION */}
      <main className="md:hidden bg-[#F3F4F7] flex flex-col overflow-hidden" style={{ height: '100dvh' }}>

        {/* Top Half - Visualization with dimension lines */}
        <section className="h-1/2 p-3 flex flex-col">
          <div className="h-full flex-1 bg-white rounded-[24px] shadow-sm relative flex items-center justify-center overflow-visible">

            {/* Window visualization - uses native smaller size, no scale */}
            <WindowVisualization
              windowType={windowType}
              frameTexture={selectedTexture}
              isDoor={isDoor}
              hideDimensionLines={true}
              isMobile={true}
              height={height}
              width={width}
              onHeightChange={setHeight}
              onWidthChange={setWidth}
            />
          </div>
        </section>

        {/* Bottom Half - Slider */}
        <section className="h-1/2 p-3 pt-0">
          <div className="h-full bg-white rounded-[24px] shadow-sm flex flex-col overflow-hidden">

            {/* Slider content - strict 1 slide at a time */}
            <div
              ref={sliderRef}
              onScroll={handleScroll}
              className="flex-1 flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
              style={{ scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch' }}
            >
              {/* Slide 1: Product/Material Type */}
              <div className="min-w-full snap-start snap-always flex flex-col p-4">
                {/* Header row: title + indicators */}
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-lg font-semibold text-[#10344A]">{slidesTitles[1]}</h2>
                  <div className="flex gap-2">
                    {slidesTitles.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => scrollToSlide(index)}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${currentSlide === index
                          ? "bg-[#10344A]"
                          : "bg-gray-300"
                          }`}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex-1 flex flex-col justify-center gap-4">
                  <ToggleButtons
                    options={["Окна", "Двери"]}
                    selected={productType}
                    onSelect={handleProductTypeChange}
                  />
                  <ToggleButtons
                    options={["ПВХ", "Алюмин"]}
                    selected={materialType}
                    onSelect={setMaterialType}
                  />
                </div>
              </div>

              {/* Slide 2: Window Type Selection */}
              <div className="min-w-full snap-start snap-always flex flex-col p-4">
                {/* Header row: title + indicators */}
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-lg font-semibold text-[#10344A]">{slidesTitles[0]}</h2>
                  <div className="flex gap-2">
                    {slidesTitles.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => scrollToSlide(index)}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${currentSlide === index
                          ? "bg-[#10344A]"
                          : "bg-gray-300"
                          }`}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex-1 flex flex-col gap-2">
                  <WindowTypeSelector
                    selected={windowType}
                    onSelect={setWindowType}
                    isDoor={isDoor}
                    isMobile={true}
                  />
                </div>
              </div>


              {/* Slide 3: Settings */}
              <div className="min-w-full snap-start snap-always flex flex-col p-4 overflow-hidden">
                {/* Header row: title + indicators */}
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-lg font-semibold text-[#10344A]">{slidesTitles[2]}</h2>
                  <div className="flex gap-2">
                    {slidesTitles.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => scrollToSlide(index)}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${currentSlide === index
                          ? "bg-[#10344A]"
                          : "bg-gray-300"
                          }`}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto flex flex-col gap-4">
                  <SettingsPanel
                    profileSeries={profileSeries}
                    onProfileSeriesChange={setProfileSeries}
                    glassPackage={glassPackage}
                    onGlassPackageChange={setGlassPackage}
                    mechanism={mechanism}
                    onMechanismChange={setMechanism}
                  />
                  <ColorSwatches
                    label="Ламинация"
                    colors={laminationColors}
                    selected={lamination}
                    onSelect={setLamination}
                  />
                  <ColorSwatches
                    label="Цвет фурнитуры"
                    colors={hardwareColors}
                    selected={hardwareColor}
                    onSelect={setHardwareColor}
                  />
                  {!isDoor && (
                    <Checkboxes
                      label="Комплектующие"
                      options={accessories}
                      selected={selectedAccessories}
                      onToggle={handleAccessoryToggle}
                    />
                  )}
                </div>
              </div>

              {/* Slide 4: Contact Form */}
              <div className="min-w-full snap-start snap-always flex flex-col p-4">
                {/* Header row: title + indicators */}
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-lg font-semibold text-[#10344A]">{slidesTitles[3]}</h2>
                  <div className="flex gap-2">
                    {slidesTitles.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => scrollToSlide(index)}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${currentSlide === index
                          ? "bg-[#10344A]"
                          : "bg-gray-300"
                          }`}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <ContactForm onSubmit={handleFinalSubmit} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* DESKTOP VERSION */}
      <main className="hidden md:flex min-h-screen bg-[#F3F4F7] p-2 xl:p-4 2xl:p-10 items-center justify-center">
        <div className="flex w-full h-full gap-2 xl:gap-4 2xl:gap-[34px] max-w-[1920px]">

          <section className="flex-1 bg-white rounded-[20px] xl:rounded-[30px] 2xl:rounded-[50px] p-3 xl:p-5 2xl:p-[30px_20px] flex gap-3 xl:gap-6 2xl:gap-[69px] overflow-hidden shadow-sm">
            <div className="w-[220px] xl:w-[280px] 2xl:w-[410px] shrink-0 flex flex-col gap-2 xl:gap-4 2xl:gap-6">
              <WindowTypeSelector
                selected={windowType}
                onSelect={setWindowType}
                isDoor={isDoor}
              />
              <div className="flex flex-col gap-1 xl:gap-2 2xl:gap-[10px]">
                <ToggleButtons
                  options={["Окна", "Двери"]}
                  selected={productType}
                  onSelect={handleProductTypeChange}
                />
                <ToggleButtons
                  options={["Алюмин", "ПВХ"]}
                  selected={materialType}
                  onSelect={setMaterialType}
                />
              </div>
            </div>

            <div className="w-px bg-gray-200 shrink-0" />

            <div className="flex-1 flex flex-col gap-2 xl:gap-4 2xl:gap-6 min-w-[200px]">
              <SettingsPanel
                profileSeries={profileSeries}
                onProfileSeriesChange={setProfileSeries}
                glassPackage={glassPackage}
                onGlassPackageChange={setGlassPackage}
                mechanism={mechanism}
                onMechanismChange={setMechanism}
              />
              <ColorSwatches
                label="Ламинация"
                colors={laminationColors}
                selected={lamination}
                onSelect={setLamination}
              />
              <ColorSwatches
                label="Цвет фурнитуры"
                colors={hardwareColors}
                selected={hardwareColor}
                onSelect={setHardwareColor}
              />
              {!isDoor && (
                <Checkboxes
                  label="Комплектующие"
                  options={accessories}
                  selected={selectedAccessories}
                  onToggle={handleAccessoryToggle}
                />
              )}
            </div>
          </section>

          <aside className="w-[350px] xl:w-[450px] 2xl:w-[670px] shrink-0 flex flex-col gap-2 xl:gap-4 2xl:gap-[34px]">
            <section className="bg-white rounded-[20px] xl:rounded-[30px] 2xl:rounded-[50px] p-2 xl:p-4 2xl:p-[33px_36px] flex-1 flex items-center justify-center overflow-visible shadow-sm">
              <div className="scale-[0.5] xl:scale-[0.7] 2xl:scale-100 origin-center">
                <WindowVisualization
                  windowType={windowType}
                  frameTexture={selectedTexture}
                  isDoor={isDoor}
                  height={height}
                  width={width}
                  onHeightChange={setHeight}
                  onWidthChange={setWidth}
                />
              </div>
            </section>

            <section className="bg-white rounded-[20px] xl:rounded-[30px] 2xl:rounded-[50px] p-3 xl:p-5 2xl:p-[33px_36px] flex flex-col gap-2 xl:gap-4 2xl:gap-6 justify-center shadow-sm">
              <ContactForm onSubmit={handleFinalSubmit} />
            </section>
          </aside>
        </div>
      </main>
    </>
  );
}
