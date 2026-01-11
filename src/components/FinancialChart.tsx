"use client";

import { FinancialYear } from "@/lib/engine-v2";
import { useState, useMemo, useRef, useEffect } from "react";
import { TrendingUp, TrendingDown, Maximize2, Zap } from "lucide-react";

interface FinancialChartProps {
    history: FinancialYear[];
    currency: string;
}

export default function FinancialChart({ history, currency }: FinancialChartProps) {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

    // Handle Resize
    useEffect(() => {
        if (!containerRef.current) return;
        const resizeObserver = new ResizeObserver((entries) => {
            if (entries[0]) {
                const { width, height } = entries[0].contentRect;
                setDimensions({ width, height });
            }
        });
        resizeObserver.observe(containerRef.current);
        return () => resizeObserver.disconnect();
    }, []);

    // Sort chronologically
    const data = useMemo(() => {
        if (!history) return [];
        return [...history].sort((a, b) => a.year - b.year);
    }, [history]);

    if (!data.length) return null;

    // Dimensions
    // Use resize dimensions if available, else standard fallbacks
    const width = dimensions.width || 800;
    const height = Math.max(300, dimensions.height || 300);
    const padding = { top: 60, right: 0, bottom: 40, left: 0 };
    const chartHeight = height - padding.top - padding.bottom;
    const chartWidth = width - padding.left - padding.right;

    // Scales
    const maxRevenue = Math.max(...data.map(d => d.revenue)) * 1.1; // 10% headroom
    const minRevenue = Math.min(...data.map(d => d.revenue)) * 0.9;

    const getY = (val: number) => {
        const range = maxRevenue - minRevenue;
        if (range === 0) return height - padding.bottom - (chartHeight / 2);
        return padding.top + chartHeight - ((val - minRevenue) / range) * chartHeight;
    };

    const getX = (index: number) => {
        return padding.left + (index / (data.length - 1)) * chartWidth;
    };

    // Smooth Curve Generator (Catmull-Rom to Cubic Bezier)
    const getSmoothPath = (points: { x: number, y: number }[], closeHeight?: number) => {
        if (points.length === 0) return "";
        if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

        let d = `M ${points[0].x} ${points[0].y}`;

        for (let i = 0; i < points.length - 1; i++) {
            const p0 = points[i === 0 ? 0 : i - 1];
            const p1 = points[i];
            const p2 = points[i + 1];
            const p3 = points[i + 2] || p2;

            const cp1x = p1.x + (p2.x - p0.x) * 0.2; // Tension 0.2
            const cp1y = p1.y + (p2.y - p0.y) * 0.2;
            const cp2x = p2.x - (p3.x - p1.x) * 0.2;
            const cp2y = p2.y - (p3.y - p1.y) * 0.2;

            d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
        }

        if (closeHeight !== undefined) {
            d += ` L ${points[points.length - 1].x} ${closeHeight} L ${points[0].x} ${closeHeight} Z`;
        }
        return d;
    };

    const graphPoints = data.map((d, i) => ({ x: getX(i), y: getY(d.revenue) }));
    const areaPath = getSmoothPath(graphPoints, height); // Fill to bottom of SVG
    const linePath = getSmoothPath(graphPoints);

    // Trend Logic
    const growth = data[data.length - 1].revenueGrowth || 0;
    // If we want generic green/red:
    const strokeColor = growth >= 0 ? "#10b981" : "#ef4444";

    // Formatting
    const formatMoney = (val: number) => {
        if (val >= 1000000000) return `${(val / 1000000000).toFixed(2)}B`;
        if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M`;
        return `${(val / 1000).toFixed(0)}K`;
    };

    return (
        <div className="w-full flex flex-col bg-[#0f1115] border border-white/5 rounded-2xl overflow-hidden shadow-xl" style={{ minHeight: '380px' }}>
            {/* 1. Header Area: Similar to CMC Overview */}
            <div className="flex flex-col md:flex-row md:items-end justify-between px-6 pt-6 pb-2">
                <div>
                    <div className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5 flex items-center gap-2">
                        <Zap className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        Performance Trend
                    </div>
                    <div className="flex items-baseline gap-3">
                        <span className="text-4xl font-extrabold text-white tracking-tight">
                            {formatMoney(data[data.length - 1].revenue)}
                            <span className="text-lg font-medium text-zinc-600 ml-1">{currency}</span>
                        </span>
                        <span className={`flex items-center text-sm font-bold px-2 py-0.5 rounded-md ${growth >= 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                            {growth >= 0 ? <TrendingUp className="w-3.5 h-3.5 mr-1.5" /> : <TrendingDown className="w-3.5 h-3.5 mr-1.5" />}
                            {Math.abs(growth * 100).toFixed(2)}%
                        </span>
                    </div>
                    <div className="text-xs text-zinc-500 mt-1 font-medium">
                        Last reported Annual Revenue
                    </div>
                </div>

                {/* Styled Timeframe Toggles (Visual) - REMOVED AS REQUESTED */}
            </div>

            {/* 2. Chart Canvas */}
            <div className="relative flex-1 w-full h-full min-h-[250px] group" ref={containerRef}>
                <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} className="overflow-visible preserve-3d">
                    <defs>
                        <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.15" />
                            <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
                        </linearGradient>
                        {/* Subtle Glow just for line */}
                        <filter id="lineGlow" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                            <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>

                    {/* Minimal Grid - Only 2 horizontal lines */}
                    <line x1="0" y1={height - padding.bottom} x2={width} y2={height - padding.bottom} stroke="#333" strokeOpacity="0.5" strokeDasharray="3 3" />
                    <line x1="0" y1={padding.top} x2={width} y2={padding.top} stroke="#333" strokeOpacity="0.2" strokeDasharray="3 3" />

                    {/* Chart Paths */}
                    <path d={areaPath} fill="url(#areaGradient)" className="transition-all duration-700 ease-out" />
                    <path d={linePath} fill="none" stroke={strokeColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#lineGlow)" className="transition-all duration-700 ease-out" />

                    {/* Interactive Elements */}
                    {hoveredIndex !== null && (
                        <g>
                            {/* Vertical Crosshair Line (very subtle) */}
                            <line
                                x1={getX(hoveredIndex)}
                                y1={padding.top}
                                x2={getX(hoveredIndex)}
                                y2={height - padding.bottom}
                                stroke="#555"
                                strokeWidth="1"
                                strokeDasharray="2 2"
                                opacity="0.5"
                            />
                            {/* Point Halo */}
                            <circle cx={getX(hoveredIndex)} cy={getY(data[hoveredIndex].revenue)} r="8" fill={strokeColor} opacity="0.2" />
                            <circle cx={getX(hoveredIndex)} cy={getY(data[hoveredIndex].revenue)} r="4" fill="#0f1115" stroke={strokeColor} strokeWidth="2.5" />
                        </g>
                    )}

                    {/* Invisible Columns for Hit Detection */}
                    {data.map((d, i) => (
                        <rect
                            key={i}
                            x={i === 0 ? 0 : getX(i) - (chartWidth / (data.length - 1)) / 2}
                            y={0}
                            width={chartWidth / (data.length - 1)}
                            height={height}
                            fill="transparent"
                            onMouseEnter={() => setHoveredIndex(i)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            className="cursor-crosshair"
                        />
                    ))}
                </svg>

                {/* 3. Floating Tooltip (Detached) */}
                {hoveredIndex !== null && (
                    <div
                        className="absolute pointer-events-none z-50 flex flex-col gap-1 top-0 transition-transform duration-75 ease-out"
                        style={{
                            left: getX(hoveredIndex),
                            top: getY(data[hoveredIndex].revenue) - 10,
                            // Smart Position: Shift Left if near right edge (last 2 points)
                            transform: `translate(${hoveredIndex >= data.length - 2 ? '-90%' : '-10%'}, -100%) translateY(-15px)`
                        }}
                    >
                        <div className={`bg-[#1a1d21] border border-white/10 shadow-2xl rounded-lg px-4 py-3 flex flex-col min-w-[140px] ${hoveredIndex >= data.length - 2 ? 'items-end text-right' : 'items-start text-left'}`}>
                            <div className="text-zinc-400 text-xs font-bold mb-1">{data[hoveredIndex].year}</div>
                            <div className="text-white font-mono font-bold text-lg leading-none">
                                {formatMoney(data[hoveredIndex].revenue)}
                            </div>
                            <div className="w-full h-px bg-white/10 my-2"></div>
                            <div className="w-full flex justify-between items-center text-xs gap-4">
                                <span className="text-zinc-500">Margin</span>
                                <span className={`${data[hoveredIndex].profit > 0 ? 'text-emerald-400' : 'text-red-400'} font-bold`}>
                                    {(data[hoveredIndex].profitMargin * 100).toFixed(1)}%
                                </span>
                            </div>
                        </div>
                        {/* Triangle - Hide it or move it? Just hide for cleanliness in edge cases or adjust */}
                    </div>
                )}
            </div>

            {/* Minimal Footer */}
            <div className="h-6 w-full"></div>
        </div>
    );
}
