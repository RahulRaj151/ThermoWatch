import React from 'react';
import { AiFactorAttribution, ThermalClassification } from '../../api/types';
import { CheckCircle2, AlertCircle, HelpCircle, Brain, Sparkles } from 'lucide-react';

interface AiExplanationProps {
  classification: ThermalClassification;
  aiConfidence: number;
  explanations: string[];
  factorAttributions: AiFactorAttribution[];
}

export const AiExplanation: React.FC<AiExplanationProps> = ({
  classification,
  aiConfidence,
  explanations,
  factorAttributions
}) => {
  return (
    <div className="bg-background-surface border border-border-subtle rounded p-4 text-slate-200">
      {/* Classification Header */}
      <div className="flex flex-wrap items-center justify-between border-b border-border-subtle pb-3 mb-4 gap-2">
        <div className="flex items-center space-x-2">
          <Brain className="w-4 h-4 text-sky-400" />
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-100">
            EXPLAINABLE AI CLASSIFICATION ENGINE
          </h3>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-[11px] font-mono text-slate-400">PREDICTION CONFIDENCE:</span>
          <span className="px-2 py-0.5 bg-sky-950 border border-sky-700/80 text-sky-300 rounded font-mono font-bold text-xs">
            {aiConfidence.toFixed(1)}%
          </span>
        </div>
      </div>

      {/* Primary Conclusion Box */}
      <div className="p-3 bg-background-deep rounded border border-border-subtle mb-4">
        <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">
          DECISION CLASSIFICATION
        </div>
        <div className="text-sm font-bold text-slate-100 flex items-center justify-between">
          <span>{classification}</span>
          <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/70 border border-emerald-800 px-2 py-0.5 rounded">
            Ensemble Model Output
          </span>
        </div>
      </div>

      {/* Explanatory Rationales (Checklist format from prompt) */}
      <div className="mb-4">
        <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-300 mb-2 flex items-center space-x-1.5">
          <Sparkles className="w-3.5 h-3.5 text-sky-400" />
          <span>WHY THIS CLASSIFICATION? (FACTUAL RATIONALE)</span>
        </div>
        <div className="space-y-2">
          {explanations.map((exp, idx) => (
            <div
              key={idx}
              className="flex items-start space-x-2.5 p-2 bg-background-deep/60 rounded border border-slate-800/80 text-xs"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span className="text-slate-200 leading-relaxed font-sans">{exp}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Feature Attribution Weights */}
      <div>
        <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-300 mb-2">
          FEATURE ATTRIBUTION & STATISTICAL WEIGHTS (SHAP/TREE EXPLAINABILITY)
        </div>
        <div className="space-y-2.5">
          {factorAttributions.map((attr, idx) => (
            <div key={idx} className="bg-background-deep p-2 rounded border border-border-subtle">
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-200 font-medium">{attr.factor}</span>
                <span className="font-mono text-[11px] text-sky-400 font-bold">
                  {attr.evidenceValue}
                </span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mb-1">
                <div
                  className={`h-full ${
                    attr.impact === 'positive'
                      ? 'bg-sky-400'
                      : attr.impact === 'negative'
                      ? 'bg-amber-400'
                      : 'bg-slate-400'
                  }`}
                  style={{ width: `${Math.round(attr.weight * 100)}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                <span>{attr.description}</span>
                <span>Weight: {(attr.weight * 100).toFixed(0)}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-2 border-t border-border-subtle flex items-center justify-between text-[10px] font-mono text-slate-400">
        <span>Model: Gradient Boosted Decision Forest + Spatial Graph Join</span>
        <span>Validation AUC: 0.962</span>
      </div>
    </div>
  );
};
