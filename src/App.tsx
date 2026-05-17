import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Sparkles, RefreshCw, ChevronLeft } from 'lucide-react';
import ImageUpload from './components/ImageUpload';
import AnalysisResult from './components/AnalysisResult';
import { AnalysisData } from './types';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelected = async (base64: string) => {
    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image: base64 }),
      });

      if (!response.ok) {
        throw new Error('분석 중 오류가 발생했습니다. 다시 시도해주세요.');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const restart = () => {
    setResult(null);
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen selection:bg-editorial-text selection:text-white flex flex-col">
      <header className="flex justify-between items-center px-10 py-6 border-b editorial-border sticky top-0 bg-editorial-bg z-50">
        <div className="flex items-center gap-8">
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-editorial-text">Persona Palette™</span>
          <nav className="hidden md:flex gap-6">
            <button className="text-[11px] font-medium tracking-wider uppercase underline underline-offset-4 decoration-editorial-text">Analysis</button>
            <button className="text-[11px] font-medium tracking-wider uppercase opacity-50 hover:opacity-100 transition-opacity">Archive</button>
          </nav>
        </div>
        <div className="text-[11px] font-medium tracking-wider uppercase opacity-70">
          Consultant: <span className="italic font-serif">Gemini AI Expert</span>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12 md:py-20">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="uploader"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <div className="max-w-2xl mx-auto text-center space-y-6">
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  className="inline-block p-4 rounded-[2.5rem] bg-white shadow-xl shadow-zinc-200/50 mb-4"
                >
                  <Camera className="w-12 h-12 text-zinc-900" />
                </motion.div>
                <h2 className="text-6xl md:text-8xl font-serif italic font-medium tracking-tight text-editorial-text leading-tight">
                  Discover Your <br />
                  <span className="opacity-40">Chromatic Identity</span>
                </h2>
                <p className="text-base md:text-lg text-editorial-muted font-serif italic max-w-lg mx-auto">
                  "Reveal the unique spectrum that defines your natural elegance through advanced cinematic analysis."
                </p>
              </div>

              <ImageUpload
                onImageSelected={handleImageSelected}
                isLoading={isLoading}
              />

              {error && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="max-w-md mx-auto p-4 bg-red-50 border border-red-100 text-red-600 rounded-sm text-center text-xs font-bold uppercase tracking-widest"
                >
                  {error}
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <button
                onClick={restart}
                className="mb-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-editorial-accent hover:text-editorial-text transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Return to Analysis
              </button>
              <AnalysisResult data={result} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="px-10 py-6 bg-editorial-text text-white flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[9px] uppercase tracking-[0.2em] opacity-60">
          Disclaimer: Photo analysis is light-dependent and for reference only.
        </p>
        <div className="flex items-center gap-8 text-[9px] font-bold uppercase tracking-widest">
          <span>Precision</span>
          <span>© 2026 AI Studio</span>
        </div>
      </footer>
    </div>
  );
}

