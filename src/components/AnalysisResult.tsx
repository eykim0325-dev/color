import React from 'react';
import { motion } from 'motion/react';
import { 
  AlertCircle,
  Scissors,
  User,
  Heart,
  Lightbulb,
  Ban
} from 'lucide-react';
import { AnalysisData, ColorRecommendation } from '../types';

interface AnalysisResultProps {
  data: AnalysisData;
}

export default function AnalysisResult({ data }: AnalysisResultProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-col border border-editorial-border bg-editorial-bg"
    >
      {/* Editorial Header */}
      <div className="p-10 border-b border-editorial-border">
        <span className="label-caps mb-3 block">Your Signature Season</span>
        <h1 className="text-7xl md:text-[100px] leading-none font-serif italic tracking-tight text-editorial-text">
          {data.season_type.split(' ')[0]} <span className="opacity-40">{data.season_type.split(' ')[1] || ''}</span>
        </h1>
        <div className="flex flex-wrap gap-4 mt-6 items-center">
          <span className="px-4 py-1.5 border border-editorial-text text-[10px] font-bold uppercase tracking-[0.2em]">
            {data.sub_type}
          </span>
          <span className="text-[13px] text-editorial-accent italic font-serif">
            Confidence Index: {(data.confidence * 100).toFixed(0)}%
          </span>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="flex flex-col lg:flex-row min-h-[600px]">
        {/* Left: Summary & Stats */}
        <div className="lg:w-[450px] border-b lg:border-b-0 lg:border-r border-editorial-border flex flex-col">
          <div className="p-10 flex-1 border-b border-editorial-border bg-editorial-surface/30">
            <span className="label-caps mb-6 block">Analysis Summary</span>
            <p className="text-xl md:text-2xl leading-relaxed text-editorial-text font-serif italic mb-8">
              "{data.summary}"
            </p>
            <div className="space-y-4 pt-8 border-t border-editorial-border">
              <StatRow label="Undertone" value={data.tone_direction === 'warm' ? 'Warm' : data.tone_direction === 'cool' ? 'Cool' : 'Neutral'} />
              <StatRow label="Luminosity" value={data.analysis.brightness} />
              <StatRow label="Chroma" value={data.analysis.saturation} />
              <StatRow label="Definition" value={data.analysis.contrast} />
            </div>
          </div>
          <div className="p-10 bg-editorial-bg">
             <span className="label-caps mb-4 block">Skin Characteristic</span>
             <p className="text-[13px] text-editorial-muted leading-relaxed font-serif italic">
                {data.analysis.skin_tone}
             </p>
          </div>
        </div>

        {/* Right: Colors & Style */}
        <div className="flex-1 flex flex-col">
          {/* Palette Section */}
          <div className="grid grid-cols-1 md:grid-cols-5 border-b border-editorial-border">
            <div className="md:col-span-3 p-10 border-b md:border-b-0 md:border-r border-editorial-border bg-editorial-surface/50">
               <span className="label-caps mb-8 block">Chromatic Palette</span>
               <div className="grid grid-cols-4 gap-3">
                  {data.recommended_colors.map((color, idx) => (
                    <div key={idx} className="group relative">
                      <div 
                        className="aspect-square rounded-sm shadow-sm transition-transform group-hover:scale-105 border border-editorial-border/50" 
                        style={{ backgroundColor: color.hex }}
                      />
                      <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 -translate-x-1/2 bg-editorial-text text-white text-[10px] py-1 px-2 rounded whitespace-nowrap pointer-events-none transition-opacity">
                        {color.name}: {color.reason}
                      </div>
                    </div>
                  ))}
               </div>
            </div>
            <div className="md:col-span-2 p-10 bg-editorial-bg">
               <span className="label-caps mb-6 block underline decoration-red-400 decoration-2 underline-offset-4">Avoidance Spectrum</span>
               <div className="flex gap-4">
                  {data.avoid_colors.map((color, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-2">
                       <div className="w-10 h-10 rounded-full border-2 border-white shadow-md" style={{ backgroundColor: color.hex }} />
                       <span className="text-[9px] font-bold uppercase text-editorial-accent">{color.name}</span>
                    </div>
                  ))}
               </div>
               <p className="text-[11px] text-editorial-muted mt-6 font-serif italic leading-relaxed">
                  Avoid harsh contrasts and warm muddy tones that may overshadow your natural brilliance.
               </p>
            </div>
          </div>

          {/* Recommendations Spec */}
          <div className="grid grid-cols-1 md:grid-cols-3 flex-1">
            <RecommendationBox title="Visage" icon={Heart}>
               <div className="space-y-4">
                  <SpecItem label="Lips" values={data.makeup_recommendations.lip} />
                  <SpecItem label="Cheeks" values={data.makeup_recommendations.blush} />
                  <SpecItem label="Eyes" values={data.makeup_recommendations.eyeshadow} />
               </div>
            </RecommendationBox>
            
            <RecommendationBox title="Frame" icon={Scissors} className="border-y md:border-y-0 md:border-x border-editorial-border">
               <div className="space-y-4">
                  <SpecItem label="Tresses" values={data.hair_recommendations} />
                  <SpecItem label="Attire" values={data.fashion_recommendations} />
               </div>
            </RecommendationBox>

            <RecommendationBox title="Curated Tips" icon={Lightbulb}>
               <p className="text-[13px] text-editorial-muted leading-relaxed font-serif italic">
                  "{data.style_tip}"
               </p>
            </RecommendationBox>
          </div>
        </div>
      </div>

      {/* Editorial Footer / Disclaimer */}
      <div className="p-10 border-t border-editorial-border bg-editorial-surface/30">
        <div className="flex flex-col md:flex-row justify-between gap-8 opacity-50">
          <div className="max-w-xl space-y-2">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-editorial-text">
              <AlertCircle className="w-3 h-3" /> Technical Disclaimer
            </div>
            <p className="text-[11px] leading-relaxed italic font-serif">
              {data.disclaimer} {data.photo_quality_note}
            </p>
          </div>
          <div className="text-[10px] font-bold uppercase tracking-[.3em] flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-editorial-text" /> 
             Authenticated Analysis
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function StatRow({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between items-end border-b border-editorial-border/60 pb-2">
      <span className="text-[10px] font-bold uppercase tracking-widest text-editorial-accent">{label}</span>
      <span className="text-base font-serif italic text-editorial-text">{value}</span>
    </div>
  );
}

function RecommendationBox({ title, icon: Icon, children, className = "" }: { title: string, icon: any, children: React.ReactNode, className?: string }) {
  return (
    <div className={`p-10 ${className}`}>
      <div className="flex items-center gap-3 mb-6">
        <Icon className="w-4 h-4 text-editorial-accent" />
        <span className="label-caps">{title}</span>
      </div>
      {children}
    </div>
  );
}

function SpecItem({ label, values }: { label: string, values: string[] }) {
  return (
    <div>
       <span className="text-[9px] font-bold uppercase tracking-widest text-editorial-accent block mb-2">{label}</span>
       <div className="flex flex-wrap gap-1.5">
          {values.map((v, i) => (
            <span key={i} className="text-[12px] font-serif italic text-editorial-text">{v}{i < values.length - 1 ? ',' : ''}</span>
          ))}
       </div>
    </div>
  );
}
