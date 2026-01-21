"use client";

import { useState } from "react";

interface WindowVisualizationProps {
    windowType: number;
    frameTexture?: string;
    isDoor?: boolean;
    hideDimensionLines?: boolean;
    isMobile?: boolean;
    height: number;
    width: number;
    onHeightChange: (val: number) => void;
    onWidthChange: (val: number) => void;
}

export default function WindowVisualization({
    windowType,
    frameTexture,
    isDoor = false,
    hideDimensionLines = false,
    isMobile = false,
    height,
    width,
    onHeightChange,
    onWidthChange
}: WindowVisualizationProps) {

    const MIN_SIZE = 500;
    const MAX_SIZE = 2200;

    // For mobile: use 100% width container, for desktop: use scale
    const scale = 0.2;
    const displayHeight = height * scale;
    const displayWidth = width * scale;

    const frameWidth = isMobile ? 8 : 14;

    // Mobile dynamic sizing: scale based on slider values
    const mobileMaxSize = 240; // Maximum size in pixels
    const mobileMinSize = 80;  // Minimum size in pixels
    const mobileWidth = mobileMinSize + ((width - MIN_SIZE) / (MAX_SIZE - MIN_SIZE)) * (mobileMaxSize - mobileMinSize);
    const mobileHeight = mobileMinSize + ((height - MIN_SIZE) / (MAX_SIZE - MIN_SIZE)) * (mobileMaxSize - mobileMinSize);

    // Diagonal pattern for door panels
    const DiagonalPattern = ({ id }: { id: string }) => (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.15 }}>
            <defs>
                <pattern id={id} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                    <line x1="0" y1="0" x2="40" y2="40" stroke="#d1d5db" strokeWidth="2" />
                    <line x1="40" y1="0" x2="0" y2="40" stroke="#d1d5db" strokeWidth="2" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>
    );

    // Mobile layout: fill container
    if (isMobile) {
        return (
            <div className="w-full h-full p-4 flex flex-col">
                {/* Main row: window + vertical slider */}
                <div className="flex-1 flex items-center h-full relative">
                    {/* Window container - centered */}
                    <div className="flex-1 flex items-center justify-center">
                        <div className="relative" style={{ width: `${mobileWidth}px`, height: `${mobileHeight}px` }}>
                            {/* Window sill */}
                            <div
                                className="absolute -bottom-2 left-0 right-0 h-4 rounded-sm"
                                style={{
                                    background: "linear-gradient(to bottom, #d1d5db 0%, #9ca3af 50%, #6b7280 100%)",
                                    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                                    width: "calc(100% + 16px)",
                                    left: "-8px"
                                }}
                            />
                            {/* Main frame */}
                            <div
                                className="relative w-full h-full rounded-sm overflow-hidden"
                                style={{
                                    padding: `${frameWidth}px`,
                                    backgroundColor: "#1e2939",
                                    backgroundImage: frameTexture ? `url(${frameTexture})` : "none",
                                    backgroundSize: "cover",
                                    backgroundPosition: "center"
                                }}
                            >
                                <div className="w-full h-full flex gap-0">
                                    {renderWindowPanes()}
                                </div>
                            </div>


                        </div>
                    </div>

                    {/* Vertical range slider - at right edge with offset */}
                    <div className="h-full flex flex-col items-center justify-center absolute right-[-10px] w-[54px]">
                        <span className="text-xs font-medium text-[#10344A] mb-1">{height} мм</span>
                        <div className="flex-1 relative flex items-center h-full">
                            {/* Vertical line */}
                            <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-[#10344A]" />
                            <input
                                type="range"
                                min={MIN_SIZE}
                                max={MAX_SIZE}
                                value={height}
                                onChange={(e) => onHeightChange(Number(e.target.value))}
                                className="h-full cursor-pointer relative z-10"
                                style={{ writingMode: "vertical-lr", direction: "rtl" }}
                            />
                        </div>
                    </div>
                </div>

                {/* Horizontal range slider - bottom */}
                <div className="w-full flex flex-col items-center mt-4">
                    <div className="w-full max-w-[280px] relative h-7">
                        {/* Horizontal line - positioned at thumb center */}
                        <div className="absolute top-[14px] left-0 right-0 h-0.5 bg-[#10344A]" />
                        <input
                            type="range"
                            min={MIN_SIZE}
                            max={MAX_SIZE}
                            value={width}
                            onChange={(e) => onWidthChange(Number(e.target.value))}
                            className="absolute top-0 left-0 w-full h-7 top-[5px] cursor-pointer z-10"
                            style={{ background: 'transparent' }}
                        />
                    </div>
                    <span className="text-xs font-medium text-[#10344A] mt-1">{width} мм</span>
                </div>
            </div>
        );
    }

    // Desktop layout: fixed size with scale
    function renderWindowPanes() {
        if (isDoor) {
            return windowType === 1 ? (
                <div className="flex-1 relative" style={{ padding: "6px", background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 50%, rgba(255,255,255,0.95) 100%)" }}>
                    <div className="w-full h-full border-4 border-gray-200 relative overflow-hidden bg-white">
                        <DiagonalPattern id="door-mob-1" />
                        <div className="absolute right-[6%] top-1/2 -translate-y-1/2 w-[6%] max-w-[7px] h-[35%] rounded-full bg-gradient-to-r from-gray-300 via-gray-100 to-gray-300" />
                    </div>
                </div>
            ) : (
                <>
                    <div className="w-[35%] relative" style={{ padding: "6px", background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 50%, rgba(255,255,255,0.95) 100%)" }}>
                        <div className="w-full h-full border-4 border-gray-200 bg-white" />
                    </div>
                    <div className="flex-1 relative" style={{ padding: "6px", background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 50%, rgba(255,255,255,0.95) 100%)" }}>
                        <div className="w-full h-full border-4 border-gray-200 relative overflow-hidden bg-white">
                            <DiagonalPattern id="door-mob-2" />
                            <div className="absolute right-[6%] top-1/2 -translate-y-1/2 w-[6%] max-w-[7px] h-[35%] rounded-full bg-gradient-to-r from-gray-300 via-gray-100 to-gray-300" />
                        </div>
                    </div>
                </>
            );
        }

        // Windows
        if (windowType === 1) {
            // Single pane - one full opening window
            return (
                <div className="flex-1 relative" style={{ padding: "6px", background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 50%, rgba(255,255,255,0.95) 100%)" }}>
                    <div className="w-full h-full border-4 border-gray-200 relative bg-white/40">
                        <div className="absolute left-[6%] top-1/2 -translate-y-1/2 w-[5%] h-[30%] rounded-full bg-gradient-to-r from-gray-300 via-gray-100 to-gray-300 max-w-[7px]" />
                    </div>
                </div>
            );
        } else if (windowType === 2) {
            return (
                <>
                    <div className="flex-1 relative" style={{ padding: "6px", background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 50%, rgba(255,255,255,0.95) 100%)" }}>
                        <div className="w-full h-full border-4 border-gray-200 relative bg-white/40">
                            <div className="absolute right-[6%] top-1/2 -translate-y-1/2 w-[5%] h-[30%] rounded-full bg-gradient-to-r from-gray-300 via-gray-100 to-gray-300" />
                        </div>
                    </div>
                    <div className="flex-1 relative" style={{ padding: "6px", background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 50%, rgba(255,255,255,0.95) 100%)" }}>
                        <div className="w-full h-full border-4 border-gray-200 relative bg-white/40">
                            <div className="absolute left-[6%] top-1/2 -translate-y-1/2 w-[5%] h-[30%] rounded-full bg-gradient-to-r from-gray-300 via-gray-100 to-gray-300 max-w-[7px]" />
                        </div>
                    </div>
                </>
            );
        } else {
            return (
                <>
                    <div className="flex-1 relative" style={{ padding: "6px", background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 50%, rgba(255,255,255,0.95) 100%)" }}>
                        <div className="w-full h-full border-4 border-gray-200 relative bg-white/40">
                            <div className="absolute right-[6%] top-1/2 -translate-y-1/2 w-[5%] h-[30%] rounded-full bg-gradient-to-r from-gray-300 via-gray-100 to-gray-300" />
                        </div>
                    </div>
                    <div className="flex-1 relative" style={{ padding: "6px", background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 50%, rgba(255,255,255,0.95) 100%)" }}>
                        <div className="w-full h-full border-4 border-gray-200 bg-white/40" />
                    </div>
                    <div className="flex-1 relative" style={{ padding: "6px", background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 50%, rgba(255,255,255,0.95) 100%)" }}>
                        <div className="w-full h-full border-4 border-gray-200 relative bg-white/40">
                            <div className="absolute right-[6%] top-1/2 -translate-y-1/2 w-[5%] h-[30%] rounded-full bg-gradient-to-r from-gray-300 via-gray-100 to-gray-300" />
                        </div>
                    </div>
                </>
            );
        }
    }

    return (
        <div className="relative flex items-center justify-center py-8" style={{ height: "534px" }}>
            <div className="relative" style={{ width: `${displayWidth}px`, height: `${displayHeight}px`, maxWidth: "450px", maxHeight: "450px" }}>
                {/* Window sill / Door threshold */}
                <div
                    className="absolute -bottom-3 left-0 right-0 h-6 rounded-sm"
                    style={{
                        background: "linear-gradient(to bottom, #d1d5db 0%, #9ca3af 50%, #6b7280 100%)",
                        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                        width: "calc(100% + 20px)",
                        left: "-10px"
                    }}
                />

                {/* Main frame with texture */}
                <div
                    className="relative w-full h-full rounded-sm overflow-hidden"
                    style={{
                        padding: `${frameWidth}px`,
                        backgroundColor: "#1e2939",
                        backgroundImage: frameTexture ? `url(${frameTexture})` : "none",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                        boxShadow: "inset 0 2px 4px rgba(0,0,0,0.15), inset 0 -2px 4px rgba(255,255,255,0.1)"
                    }}
                >
                    <div className="w-full h-full flex gap-0">
                        {/* DOOR RENDERING */}
                        {isDoor ? (
                            <>
                                {windowType === 1 ? (
                                    <div className="flex-1 relative" style={{
                                        padding: "8px",
                                        background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 50%, rgba(255,255,255,0.95) 100%)"
                                    }}>
                                        <div className="w-full h-full border-[6px] border-gray-200 relative overflow-hidden" style={{
                                            boxShadow: "inset 0 2px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.05)"
                                        }}>
                                            <div className="w-full h-full bg-white relative">
                                                <DiagonalPattern id="door-single" />
                                            </div>
                                            <div
                                                className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-24 rounded-full"
                                                style={{
                                                    background: "linear-gradient(to right, #d1d5db 0%, #f3f4f6 50%, #d1d5db 100%)",
                                                    boxShadow: "0 1px 3px rgba(0,0,0,0.2), inset 0 1px 1px rgba(255,255,255,0.5)"
                                                }}
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className="w-[35%] relative" style={{
                                            padding: "8px",
                                            background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 50%, rgba(255,255,255,0.95) 100%)"
                                        }}>
                                            <div className="w-full h-full border-[6px] border-gray-200" style={{
                                                boxShadow: "inset 0 2px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.05)"
                                            }}>
                                                <div className="w-full h-full bg-white" />
                                            </div>
                                        </div>
                                        <div className="flex-1 relative" style={{
                                            padding: "8px",
                                            background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 50%, rgba(255,255,255,0.95) 100%)"
                                        }}>
                                            <div className="w-full h-full border-[6px] border-gray-200 relative overflow-hidden" style={{
                                                boxShadow: "inset 0 2px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.05)"
                                            }}>
                                                <div className="w-full h-full bg-white relative">
                                                    <DiagonalPattern id="door-double-right" />
                                                </div>
                                                <div
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-24 rounded-full"
                                                    style={{
                                                        background: "linear-gradient(to right, #d1d5db 0%, #f3f4f6 50%, #d1d5db 100%)",
                                                        boxShadow: "0 1px 3px rgba(0,0,0,0.2), inset 0 1px 1px rgba(255,255,255,0.5)"
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </>
                                )}
                            </>
                        ) : (
                            /* WINDOW RENDERING */
                            <>
                                {windowType === 1 ? (
                                    <>
                                        <div className="w-[60%] relative" style={{
                                            padding: "8px",
                                            background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 50%, rgba(255,255,255,0.95) 100%)"
                                        }}>
                                            <div className="w-full h-full border-[6px] border-gray-200" style={{
                                                boxShadow: "inset 0 2px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.05)"
                                            }}>
                                                <div className="w-full h-full" style={{
                                                    background: "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(230,240,255,0.3) 50%, rgba(255,255,255,0.4) 100%)",
                                                }} />
                                            </div>
                                        </div>
                                        <div className="flex-1 relative" style={{
                                            padding: "8px",
                                            background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 50%, rgba(255,255,255,0.95) 100%)"
                                        }}>
                                            <div className="w-full h-full border-[6px] border-gray-200 relative" style={{
                                                boxShadow: "inset 0 2px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.05)"
                                            }}>
                                                <div className="w-full h-full relative" style={{
                                                    background: "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(230,240,255,0.3) 50%, rgba(255,255,255,0.4) 100%)",
                                                }}>
                                                    <DiagonalPattern id="window-openable-1" />
                                                </div>
                                                <div
                                                    className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-20 rounded-full"
                                                    style={{
                                                        background: "linear-gradient(to right, #d1d5db 0%, #f3f4f6 50%, #d1d5db 100%)",
                                                        boxShadow: "0 1px 3px rgba(0,0,0,0.2), inset 0 1px 1px rgba(255,255,255,0.5)"
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </>
                                ) : windowType === 2 ? (
                                    <>
                                        <div className="flex-1 relative" style={{
                                            padding: "8px",
                                            background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 50%, rgba(255,255,255,0.95) 100%)"
                                        }}>
                                            <div className="w-full h-full border-[6px] border-gray-200 relative" style={{
                                                boxShadow: "inset 0 2px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.05)"
                                            }}>
                                                <div className="w-full h-full relative" style={{
                                                    background: "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(230,240,255,0.3) 50%, rgba(255,255,255,0.4) 100%)",
                                                }}>
                                                    <DiagonalPattern id="window-left-2" />
                                                </div>
                                                <div
                                                    className="absolute right-3 top-1/2 -translate-y-1/2 w-2 h-20 rounded-full"
                                                    style={{
                                                        background: "linear-gradient(to right, #d1d5db 0%, #f3f4f6 50%, #d1d5db 100%)",
                                                        boxShadow: "0 1px 3px rgba(0,0,0,0.2), inset 0 1px 1px rgba(255,255,255,0.5)"
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex-1 relative" style={{
                                            padding: "8px",
                                            background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 50%, rgba(255,255,255,0.95) 100%)"
                                        }}>
                                            <div className="w-full h-full border-[6px] border-gray-200 relative" style={{
                                                boxShadow: "inset 0 2px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.05)"
                                            }}>
                                                <div className="w-full h-full relative" style={{
                                                    background: "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(230,240,255,0.3) 50%, rgba(255,255,255,0.4) 100%)",
                                                }}>
                                                    <DiagonalPattern id="window-right-2" />
                                                </div>
                                                <div
                                                    className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-20 rounded-full"
                                                    style={{
                                                        background: "linear-gradient(to right, #d1d5db 0%, #f3f4f6 50%, #d1d5db 100%)",
                                                        boxShadow: "0 1px 3px rgba(0,0,0,0.2), inset 0 1px 1px rgba(255,255,255,0.5)"
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div className="flex-1 relative" style={{
                                            padding: "8px",
                                            background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 50%, rgba(255,255,255,0.95) 100%)"
                                        }}>
                                            <div className="w-full h-full border-[6px] border-gray-200 relative" style={{
                                                boxShadow: "inset 0 2px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.05)"
                                            }}>
                                                <div className="w-full h-full relative" style={{
                                                    background: "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(230,240,255,0.3) 50%, rgba(255,255,255,0.4) 100%)",
                                                }}>
                                                    <DiagonalPattern id="window-left-3" />
                                                </div>
                                                <div
                                                    className="absolute right-3 top-1/2 -translate-y-1/2 w-2 h-20 rounded-full"
                                                    style={{
                                                        background: "linear-gradient(to right, #d1d5db 0%, #f3f4f6 50%, #d1d5db 100%)",
                                                        boxShadow: "0 1px 3px rgba(0,0,0,0.2), inset 0 1px 1px rgba(255,255,255,0.5)"
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex-1 relative" style={{
                                            padding: "8px",
                                            background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 50%, rgba(255,255,255,0.95) 100%)"
                                        }}>
                                            <div className="w-full h-full border-[6px] border-gray-200" style={{
                                                boxShadow: "inset 0 2px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.05)"
                                            }}>
                                                <div className="w-full h-full" style={{
                                                    background: "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(230,240,255,0.3) 50%, rgba(255,255,255,0.4) 100%)",
                                                }} />
                                            </div>
                                        </div>
                                        <div className="flex-1 relative" style={{
                                            padding: "8px",
                                            background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,240,255,0.9) 50%, rgba(255,255,255,0.95) 100%)"
                                        }}>
                                            <div className="w-full h-full border-[6px] border-gray-200 relative" style={{
                                                boxShadow: "inset 0 2px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.05)"
                                            }}>
                                                <div className="w-full h-full" style={{
                                                    background: "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(230,240,255,0.3) 50%, rgba(255,255,255,0.4) 100%)",
                                                }} />
                                                <div
                                                    className="absolute right-3 top-1/2 -translate-y-1/2 w-2 h-20 rounded-full"
                                                    style={{
                                                        background: "linear-gradient(to right, #d1d5db 0%, #f3f4f6 50%, #d1d5db 100%)",
                                                        boxShadow: "0 1px 3px rgba(0,0,0,0.2), inset 0 1px 1px rgba(255,255,255,0.5)"
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Vertical Range Slider - Height Control */}
            {!hideDimensionLines && (
                <div className="absolute -right-6 md:-right-10 xl:-right-14 2xl:-right-16 top-0 bottom-0 flex flex-col items-center justify-center">
                    <span className="text-xs md:text-sm font-medium text-[#10344A] mb-2 whitespace-nowrap">
                        {height} мм
                    </span>
                    <input
                        type="range"
                        min={MIN_SIZE}
                        max={MAX_SIZE}
                        value={height}
                        onChange={(e) => onHeightChange(Number(e.target.value))}
                        className="h-[300px] md:h-[400px] appearance-none cursor-pointer vertical-range"
                        style={{
                            writingMode: "vertical-lr",
                            direction: "rtl",
                            WebkitAppearance: "slider-vertical",
                        }}
                    />
                </div>
            )}

            {/* Horizontal Range Slider - Width Control */}
            {!hideDimensionLines && (
                <div className="absolute -bottom-6 md:-bottom-10 xl:-bottom-14 2xl:-bottom-16 left-0 right-0 flex flex-col items-center">
                    <input
                        type="range"
                        min={MIN_SIZE}
                        max={MAX_SIZE}
                        value={width}
                        onChange={(e) => onWidthChange(Number(e.target.value))}
                        className="w-[300px] md:w-[400px] appearance-none cursor-pointer h-2 bg-[#10344A] rounded-full accent-[#10344A]"
                    />
                    <span className="text-xs md:text-sm font-medium text-[#10344A] mt-2 whitespace-nowrap">
                        {width} мм
                    </span>
                </div>
            )}
        </div>
    );
}
