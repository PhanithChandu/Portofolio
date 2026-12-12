import type { PortfolioProject } from '../data/portfolioData';

interface ProjectVisualProps {
  projectId: PortfolioProject['id'];
}

export function ProjectVisual({ projectId }: ProjectVisualProps) {
  if (projectId === 'healthcare') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#F8FAFC] via-[#EFF6FF] to-[#F1F5F9] p-5 sm:p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
          <span>SHAP Feature Attribution · 442 Records</span>
          <span className="text-blue-700 font-medium">Leakage-Safe Pipeline</span>
        </div>

        <svg
          viewBox="0 0 420 185"
          role="img"
          aria-label="Illustration of SHAP feature importance and multi-model regression comparison for diabetes progression"
          className="w-full h-auto my-2"
        >
          {/* Reference grid */}
          <line x1="150" y1="16" x2="150" y2="152" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="235" y1="16" x2="235" y2="152" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="320" y1="16" x2="320" y2="152" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3" />

          {/* Feature rows */}
          {[
            { label: 'BMI', y: 34, start: 235, width: 112, color: '#1D4ED8', val: '+0.42' },
            { label: 'S5 (LTG)', y: 64, start: 235, width: 92, color: '#2563EB', val: '+0.35' },
            { label: 'Blood Pressure', y: 94, start: 235, width: 64, color: '#3B82F6', val: '+0.24' },
            { label: 'S3 (HDL)', y: 124, start: 185, width: 50, color: '#0F766E', val: '-0.18' },
          ].map((row) => (
            <g key={row.label}>
              <text x="16" y={row.y + 4} fill="#334155" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="500">
                {row.label}
              </text>
              <rect x={row.start} y={row.y - 8} width={row.width} height="16" rx="4" fill={row.color} fillOpacity="0.88" />
              <text
                x={row.start === 235 ? row.start + row.width + 8 : row.start - 38}
                y={row.y + 4}
                fill="#475569"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {row.val}
              </text>
            </g>
          ))}

          {/* Bottom model legend */}
          <text x="16" y="174" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Models: ElasticNet · Gradient Boosting · XGBoost
          </text>
        </svg>

        <div className="flex items-center justify-between text-xs text-slate-600 border-t border-slate-200/80 pt-3">
          <span>SHAP Global + LIME Local</span>
          <span className="font-mono tabular-nums text-slate-500">RMSE · MAE · R²</span>
        </div>
      </div>
    );
  }

  if (projectId === 'agriculture') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#F8FAFC] via-[#ECFDF5] to-[#EFF6FF] p-5 sm:p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
          <span>0/1 Knapsack Optimization Matrix</span>
          <span className="text-teal-700 font-medium">DP vs. Greedy</span>
        </div>

        <svg
          viewBox="0 0 420 185"
          role="img"
          aria-label="Illustration comparing Greedy heuristic and Dynamic Programming optimal yield under resource constraints"
          className="w-full h-auto my-2"
        >
          {/* DP Table Grid representation */}
          <text x="16" y="24" fill="#334155" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            DP State Table dp[i][W]
          </text>
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4, 5].map((c) => {
              const highlight = (r === 2 && c === 3) || (r === 3 && c === 5);
              return (
                <g key={`${r}-${c}`}>
                  <rect
                    x={16 + c * 30}
                    y={34 + r * 26}
                    width="26"
                    height="22"
                    rx="4"
                    fill={highlight ? '#1D4ED8' : c <= r + 1 ? '#DBEAFE' : '#FFFFFF'}
                    stroke="#CBD5E1"
                    strokeWidth="1"
                  />
                  <text
                    x={29 + c * 30}
                    y={49 + r * 26}
                    textAnchor="middle"
                    fill={highlight ? '#FFFFFF' : '#334155'}
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {r * 11 + c * 7}
                  </text>
                </g>
              );
            })
          )}

          {/* Side comparison bars */}
          <text x="224" y="24" fill="#334155" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Yield at Capacity W = 10
          </text>

          {/* Greedy bar */}
          <text x="224" y="54" fill="#475569" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Greedy · O(n log n)
          </text>
          <rect x="224" y="62" width="136" height="18" rx="4" fill="#94A3B8" />
          <text x="368" y="75" fill="#475569" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            53
          </text>

          {/* DP bar */}
          <text x="224" y="106" fill="#0F172A" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Dynamic Prog · O(n×W)
          </text>
          <rect x="224" y="114" width="160" height="18" rx="4" fill="#0F766E" />
          <text x="390" y="127" fill="#0F766E" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            59
          </text>

          <text x="16" y="168" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Gemini API server-side insights · Live on Vercel
          </text>
        </svg>

        <div className="flex items-center justify-between text-xs text-slate-600 border-t border-slate-200/80 pt-3">
          <span>Interactive Solver Inside Case Study</span>
          <span className="font-mono tabular-nums text-teal-700 font-medium">Optimal +11.3%</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#F8FAFC] via-[#EEF2FF] to-[#F1F5F9] p-5 sm:p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
        <span>60-Band Sonar Frequency Envelope</span>
        <span className="text-indigo-700 font-medium">Logistic Regression</span>
      </div>

      <svg
        viewBox="0 0 420 185"
        role="img"
        aria-label="Illustration of 60-band sonar spectral curves separating Rock and Mine classes"
        className="w-full h-auto my-2"
      >
        {/* Horizontal acoustic grid */}
        {[35, 72, 109, 146].map((y) => (
          <line key={y} x1="18" y1={y} x2="402" y2={y} stroke="#E2E8F0" strokeWidth="1" />
        ))}

        {/* Mine spectral envelope */}
        <path
          d="M 18 134 C 55 128, 78 96, 114 78 C 148 61, 174 36, 212 42 C 250 48, 276 86, 314 96 C 350 105, 376 118, 402 124"
          fill="none"
          stroke="#1D4ED8"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Rock spectral envelope */}
        <path
          d="M 18 142 C 52 138, 86 124, 122 116 C 158 108, 188 94, 224 100 C 260 106, 290 120, 326 126 C 360 131, 382 136, 402 138"
          fill="none"
          stroke="#0F766E"
          strokeWidth="2.2"
          strokeDasharray="6 4"
          strokeLinecap="round"
        />

        {/* Sample nodes */}
        {[
          { x: 114, y: 78, fill: '#1D4ED8' },
          { x: 212, y: 42, fill: '#1D4ED8' },
          { x: 314, y: 96, fill: '#1D4ED8' },
          { x: 122, y: 116, fill: '#0F766E' },
          { x: 224, y: 100, fill: '#0F766E' },
          { x: 326, y: 126, fill: '#0F766E' },
        ].map((pt, idx) => (
          <circle key={idx} cx={pt.x} cy={pt.y} r="4" fill="#FFFFFF" stroke={pt.fill} strokeWidth="2.2" />
        ))}

        {/* Legend */}
        <line x1="20" y1="170" x2="36" y2="170" stroke="#1D4ED8" strokeWidth="2.5" />
        <text x="42" y="174" fill="#334155" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
          Mine Signature (M)
        </text>
        <line x1="168" y1="170" x2="184" y2="170" stroke="#0F766E" strokeWidth="2.2" strokeDasharray="4 3" />
        <text x="190" y="174" fill="#334155" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
          Rock Signature (R)
        </text>
      </svg>

      <div className="flex items-center justify-between text-xs text-slate-600 border-t border-slate-200/80 pt-3">
        <span>208 Observations · Stratified 90/10</span>
        <span className="font-mono tabular-nums text-slate-500">60 Features</span>
      </div>
    </div>
  );
}
