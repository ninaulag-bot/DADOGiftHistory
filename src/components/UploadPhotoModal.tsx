import React, { useEffect, useRef } from 'react';
import { X, Upload, ImageIcon } from 'lucide-react';

interface UploadPhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectFile: (file: File) => void;
}

export function UploadPhotoModal({
  isOpen,
  onClose,
  onSelectFile
}: UploadPhotoModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleChooseFile = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onSelectFile(file);
      onClose();
    }
    e.target.value = '';
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}>
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        aria-hidden="true" />

      <div
        className="relative bg-[#FAF8F5] rounded-none shadow-xl border border-[#D8CEC1] w-[calc(100vw-2rem)] max-w-2xl min-h-[420px] mx-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#D8CEC1]">
          <h3
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-xl text-[#1C1C28]">
            Upload Profile Photo
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-[#8A8A8A] hover:text-[#1C1C28] transition-colors p-1"
            aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="pt-8 px-6 pb-0 flex flex-col min-h-[360px]">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/gif"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="flex-1 flex flex-col items-center justify-center gap-24 h-[300px]">
            <div className="w-48 h-48 rounded-full bg-[#8CA9C4]/20 flex items-center justify-center">
              <ImageIcon className="h-28 w-28 text-[#8CA9C4]" strokeWidth={1.5} />
            </div>
            <p className="text-[14px] text-[#5A5A5A] text-center max-w-[280px] px-4">
              Choose a photo from your device. JPG, PNG or GIF. Max 5MB.
            </p>
          </div>

          <div className="pt-0 pb-6">
            <button
              type="button"
              onClick={handleChooseFile}
              className="flex items-center justify-center gap-[20px] rounded-none px-[32px] py-[10px] bg-[#1A2530] hover:bg-[#2a3540] text-white font-sans font-normal uppercase tracking-[2px] text-[12px] transition-colors whitespace-nowrap w-full">
              <Upload className="h-5 w-5" />
              Choose from device
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
