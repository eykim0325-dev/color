import React, { useCallback, useState } from 'react';
import { Upload, X, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ImageUploadProps {
  onImageSelected: (base64: string) => void;
  isLoading: boolean;
}

export default function ImageUpload({ onImageSelected, isLoading }: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPreview(base64);
        onImageSelected(base64);
      };
      reader.readAsDataURL(file);
    }
  }, [onImageSelected]);

  const clearImage = () => {
    setPreview(null);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {!preview ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative"
          >
            <label className="flex flex-col items-center justify-center w-full h-[400px] border border-editorial-border bg-editorial-surface/30 hover:bg-editorial-surface/50 transition-colors cursor-pointer group">
              <div className="flex flex-col items-center justify-center p-12 text-center">
                <div className="w-12 h-12 border border-editorial-border flex items-center justify-center mb-6 group-hover:border-editorial-text transition-colors">
                  <Upload className="w-5 h-5 text-editorial-accent group-hover:text-editorial-text transition-colors" />
                </div>
                <span className="label-caps mb-4">Initialize Analysis</span>
                <p className="text-xl font-serif italic text-editorial-text mb-4">
                  "Upload a portrait for chromatic evaluation"
                </p>
                <div className="h-px w-12 bg-editorial-border mb-4" />
                <p className="text-[11px] text-editorial-accent uppercase tracking-widest max-w-xs leading-relaxed">
                  Frontal view • Neutral expression • Natural lighting (5600K)
                </p>
              </div>
              <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={handleFileChange}
                disabled={isLoading}
              />
            </label>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative border border-editorial-border p-4 bg-white"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-editorial-surface">
              <img
                src={preview}
                alt="Portrait for Analysis"
                className="w-full h-full object-cover grayscale-[0.2] contrast-[1.1]"
              />
              {isLoading && (
                <div className="absolute inset-0 bg-editorial-bg/80 backdrop-blur-sm flex flex-col items-center justify-center text-editorial-text">
                  <Loader2 className="w-8 h-8 animate-spin mb-4 opacity-40" />
                  <span className="label-caps">Conducting Scan</span>
                </div>
              )}
            </div>
            
            <div className="mt-4 flex justify-between items-center text-editorial-accent">
               <span className="text-[10px] font-bold uppercase tracking-widest">Capture: 001_Input.jpg</span>
               {!isLoading && (
                 <button
                   onClick={clearImage}
                   className="text-[10px] font-bold uppercase tracking-widest hover:text-red-500 transition-colors flex items-center gap-1"
                 >
                   <X className="w-3 h-3" /> Remove
                 </button>
               )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
