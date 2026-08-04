import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingDown, 
  BarChart3, 
  PieChart as PieIcon, 
  Layers, 
  Stethoscope, 
  Scan, 
  Pill, 
  Building2,
  Copy,
  FileCheck2
} from 'lucide-react';

const categoryData = [
  { name: 'ER Consultation', billed: 2850, benchmark: 1100, savings: 1750 },
  { name: 'Knee MRI Scan', billed: 3100, benchmark: 650, savings: 2450 },
  { name: 'Outpatient Surgery', billed: 14200, benchmark: 7350, savings: 6850 },
  { name: 'Comprehensive Labs', billed: 580, benchmark: 117, savings: 463 },
  { name: 'Pharmacy Supplies', billed: 450, benchmark: 45, savings: 405 },
];

const errorDistributionData = [
  { 
    id: 'upcoding',
    name: 'Level Upcoding', 
    value: 42, 
    color: '#05060B', 
    icon: FileCheck2,
    badgeText: 'Most Common',
    description: 'Charging for higher complexity triage or physician time than delivered.' 
  },
  { 
    id: 'markup',
    name: 'Excess Facility Markup', 
    value: 28, 
    color: '#38383e', 
    icon: Building2,
    badgeText: 'Highest $ Impact',
    description: 'Chargemaster rates exceeding regional CMS Medicare fee schedule limits.' 
  },
  { 
    id: 'unbundled',
    name: 'Unbundled Service Fees', 
    value: 18, 
    color: '#6e6d75', 
    icon: Layers,
    badgeText: 'Hidden Line Fees',
    description: 'Splitting routine bundled services into multiple separate itemized line charges.' 
  },
  { 
    id: 'duplicate',
    name: 'Duplicate Line Items', 
    value: 12, 
    color: '#a89c8a', 
    icon: Copy,
    badgeText: 'System Error',
    description: 'Double charging for supplies, room minutes, or routine venipunctures.' 
  },
];

const trendData = [
  { year: '2020', averageMarkupRatio: '3.8x', errorRate: 74 },
  { year: '2021', averageMarkupRatio: '4.1x', errorRate: 77 },
  { year: '2022', averageMarkupRatio: '4.4x', errorRate: 80 },
  { year: '2023', averageMarkupRatio: '4.7x', errorRate: 82 },
  { year: '2024', averageMarkupRatio: '5.1x', errorRate: 85 },
];

export const AnalyticsDiagramsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'comparison' | 'distribution' | 'trends'>('comparison');

  return (
    <section className="py-16 md:py-24 px-4 bg-white border-y border-neutral-200/60">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#1b1c1b] tracking-tight">
            Hospital Billed vs. Federal Benchmark
          </h2>
          {/* Simple layperson explanation */}
          <p className="mt-3 text-neutral-600 text-sm sm:text-base leading-relaxed">
            A simple look at where hospital bills go wrong, how much hospitals overcharge, and how much money you can save.
          </p>

          {/* Clean Mode Switches */}
          <div className="mt-8 flex items-center justify-center gap-2 flex-wrap">
            <button
              onClick={() => setActiveTab('comparison')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'comparison'
                  ? 'bg-[#05060B] text-white shadow-xs'
                  : 'bg-[#FCF9F7] text-neutral-600 border border-neutral-200 hover:border-neutral-300'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Markup Comparison Chart</span>
            </button>

            <button
              onClick={() => setActiveTab('distribution')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'distribution'
                  ? 'bg-[#05060B] text-white shadow-xs'
                  : 'bg-[#FCF9F7] text-neutral-600 border border-neutral-200 hover:border-neutral-300'
              }`}
            >
              <PieIcon className="w-3.5 h-3.5" />
              <span>Error Type Distribution</span>
            </button>

            <button
              onClick={() => setActiveTab('trends')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'trends'
                  ? 'bg-[#05060B] text-white shadow-xs'
                  : 'bg-[#FCF9F7] text-neutral-600 border border-neutral-200 hover:border-neutral-300'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>National Overcharge Trends</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Hospital Billed vs. Benchmark Comparison Diagram */}
        {activeTab === 'comparison' && (
          <div className="bg-[#FCF9F7] rounded-[24px] border border-neutral-200/90 p-6 md:p-10 shadow-xs transition-all">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8 border-b border-neutral-200/80 pb-6">
              <div>
                <h3 className="text-lg font-semibold text-[#1b1c1b]">
                  Average Hospital Billed Rate vs. CMS Fair Market Benchmark ($)
                </h3>
                <p className="text-xs text-neutral-500 font-mono mt-1">
                  Based on regional Outpatient & Inpatient Medicare Fee Schedule aggregates
                </p>
              </div>

              {/* Legend indicators */}
              <div className="flex items-center gap-6 text-xs font-medium shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded-xs bg-[#05060B]" />
                  <span className="text-neutral-800">Hospital Billed Charge</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded-xs bg-[#A89C8A]" />
                  <span className="text-neutral-800">CMS Fair Benchmark</span>
                </div>
              </div>
            </div>

            {/* Recharts Bar Diagram */}
            <div className="h-[340px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={categoryData}
                  margin={{ top: 20, right: 30, left: 10, bottom: 20 }}
                  barGap={8}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e2e0" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fill: '#46464b', fontSize: 12, fontFamily: 'Hanken Grotesk' }} 
                    axisLine={{ stroke: '#c7c6cb' }}
                    tickLine={false}
                  />
                  <YAxis 
                    tick={{ fill: '#77767c', fontSize: 11, fontFamily: 'Courier Prime' }} 
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(val) => `$${val}`}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-[#05060B] text-white p-3.5 rounded-xl shadow-lg border border-neutral-800 font-sans text-xs space-y-1.5">
                            <p className="font-semibold text-neutral-200 border-b border-neutral-800 pb-1">{data.name}</p>
                            <div className="flex justify-between gap-4">
                              <span className="text-neutral-400">Hospital Billed:</span>
                              <span className="font-mono text-white font-bold">${data.billed.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between gap-4">
                              <span className="text-neutral-400">CMS Benchmark:</span>
                              <span className="font-mono text-neutral-300">${data.benchmark.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between gap-4 text-emerald-400 font-semibold pt-1 border-t border-neutral-800">
                              <span>Potential Savings:</span>
                              <span className="font-mono">${data.savings.toLocaleString()}</span>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="billed" name="Hospital Billed" fill="#05060B" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="benchmark" name="CMS Fair Benchmark" fill="#A89C8A" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Clean & Professional Insights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8 pt-6 border-t border-neutral-200/80">
              
              {/* Card 1: Outpatient Surgery */}
              <div className="group bg-white p-5 rounded-2xl border border-neutral-200/90 hover:border-neutral-400 transition-all duration-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-700">
                    <Stethoscope className="w-4 h-4" />
                  </div>
                  <span className="bg-neutral-100 text-neutral-800 border border-neutral-200 text-[10px] font-bold font-mono px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    193% Markup
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-[#1b1c1b]">
                  Outpatient Surgery
                </h4>
                <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">
                  Operating room minute rates and facility fees are padded heavily on initial hospital billing statements.
                </p>
                <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between text-[11px] font-mono text-neutral-500">
                  <span>Avg Overcharge</span>
                  <span className="font-bold text-neutral-900">$6,850 per bill</span>
                </div>
              </div>

              {/* Card 2: Diagnostic Imaging */}
              <div className="group bg-white p-5 rounded-2xl border border-neutral-200/90 hover:border-neutral-400 transition-all duration-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-700">
                    <Scan className="w-4 h-4" />
                  </div>
                  <span className="bg-neutral-100 text-neutral-800 border border-neutral-200 text-[10px] font-bold font-mono px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    Up to 475%
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-[#1b1c1b]">
                  Diagnostic Imaging
                </h4>
                <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">
                  MRI and CT scans charged at hospital Chargemaster rates cost up to 5x more than independent clinics.
                </p>
                <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between text-[11px] font-mono text-neutral-500">
                  <span>Avg Overcharge</span>
                  <span className="font-bold text-neutral-900">$2,450 per scan</span>
                </div>
              </div>

              {/* Card 3: Pharmacy Supplies */}
              <div className="group bg-white p-5 rounded-2xl border border-neutral-200/90 hover:border-neutral-400 transition-all duration-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-700">
                    <Pill className="w-4 h-4" />
                  </div>
                  <span className="bg-neutral-100 text-neutral-800 border border-neutral-200 text-[10px] font-bold font-mono px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    1,000%+ Retail
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-[#1b1c1b]">
                  Pharmacy Line Items
                </h4>
                <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">
                  Standard over-the-counter painkillers or routine IV saline bags are routine targets for massive price hikes.
                </p>
                <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between text-[11px] font-mono text-neutral-500">
                  <span>Avg Overcharge</span>
                  <span className="font-bold text-neutral-900">$400+ per stay</span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Tab 2: Billing Error Type Breakdown Donut & Detail Cards */}
        {activeTab === 'distribution' && (
          <div className="bg-[#FCF9F7] rounded-[24px] border border-neutral-200/90 p-6 md:p-10 shadow-xs transition-all">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Donut Chart */}
              <div className="lg:col-span-5 h-[320px] relative flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={errorDistributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={72}
                      outerRadius={118}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {errorDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-[#05060B] text-white p-3 rounded-xl text-xs font-sans shadow-md border border-neutral-800">
                              <p className="font-semibold text-neutral-200">{data.name}</p>
                              <p className="font-mono text-emerald-400 font-bold">{data.value}% of Flagged Errors</p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>

                {/* Center Badge */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-3xl font-bold font-logo text-[#05060B]">80%</span>
                  <span className="text-[10px] uppercase font-mono text-neutral-500 tracking-wider">Error Rate</span>
                </div>
              </div>

              {/* Right Clean Detail Cards */}
              <div className="lg:col-span-7 space-y-3.5">
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-[#1b1c1b]">
                    Distribution of Hospital Billing Discrepancies
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1">
                    Analysis of over 10,000 audited hospital statements shows four primary error mechanics:
                  </p>
                </div>

                {errorDistributionData.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div 
                      key={item.id}
                      className="group p-4 rounded-2xl bg-white border border-neutral-200/90 hover:border-neutral-400 transition-all duration-200"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-neutral-900 text-white flex items-center justify-center shrink-0">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-sm font-bold text-[#1b1c1b]">
                            {item.name}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono bg-neutral-100 text-neutral-600 px-2.5 py-0.5 rounded-full font-semibold">
                            {item.badgeText}
                          </span>
                          <span className="font-mono text-sm font-bold text-neutral-900">
                            {item.value}%
                          </span>
                        </div>
                      </div>

                      {/* Visual Animated Progress Bar */}
                      <div className="w-full h-1.5 bg-neutral-100 rounded-full overflow-hidden my-2">
                        <div 
                          className="h-full rounded-full transition-all duration-500"
                          style={{ 
                            width: `${item.value}%`,
                            backgroundColor: item.color 
                          }}
                        />
                      </div>

                      <p className="text-xs text-neutral-500 leading-normal">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>
        )}

        {/* Tab 3: National Overcharge Trends Chart */}
        {activeTab === 'trends' && (
          <div className="bg-[#FCF9F7] rounded-[24px] border border-neutral-200/90 p-6 md:p-10 shadow-xs transition-all">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-[#1b1c1b]">
                Rising Hospital Chargemaster Markup Trends (2020 – 2024)
              </h3>
              <p className="text-xs text-neutral-500 font-mono mt-1">
                Data reflects national hospital gross revenue markups over Medicare cost report limits
              </p>
            </div>

            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={trendData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#05060B" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#05060B" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e2e0" vertical={false} />
                  <XAxis 
                    dataKey="year" 
                    tick={{ fill: '#46464b', fontSize: 12, fontFamily: 'Hanken Grotesk' }}
                    axisLine={{ stroke: '#c7c6cb' }}
                  />
                  <YAxis 
                    tick={{ fill: '#77767c', fontSize: 11, fontFamily: 'Courier Prime' }}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <Tooltip 
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-[#05060B] text-white p-3 rounded-xl text-xs font-sans shadow-md border border-neutral-800 space-y-1">
                            <p className="font-semibold text-neutral-300">Year {data.year}</p>
                            <p className="text-neutral-400">Error Frequency: <span className="text-white font-bold font-mono">{data.errorRate}%</span></p>
                            <p className="text-neutral-400">Avg Chargemaster Markup: <span className="text-amber-300 font-bold font-mono">{data.averageMarkupRatio}</span></p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Area type="monotone" dataKey="errorRate" stroke="#05060B" strokeWidth={2.5} fillOpacity={1} fill="url(#trendGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-white border border-neutral-200/80 flex items-center gap-3 text-xs text-neutral-600">
              <TrendingDown className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>
                <strong>Audit Impact:</strong> While hospital error rates have steadily climbed to 85% in 2024, line-item audits effectively reduce patient responsibility back to Medicare-aligned benchmark thresholds.
              </span>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

