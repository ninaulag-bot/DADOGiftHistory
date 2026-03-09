import React, { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
interface DeleteConfirmModalProps {
  isOpen: boolean;
  itemName: string;
  itemType?: string;
  onCancel: () => void;
  onConfirm: () => void;
}
export function DeleteConfirmModal({
  isOpen,
  itemName,
  itemType = 'item',
  onCancel,
  onConfirm
}: DeleteConfirmModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  useEffect(() => {
    if (isOpen) setStep(1);
  }, [isOpen]);
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/20 backdrop-blur-sm p-4"
      onClick={() => {
        onCancel();
        setStep(1);
      }}>

      <div
        className="bg-[#FAF8F5] rounded-none shadow-xl w-[calc(100vw-2rem)] max-w-sm mx-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}>

        {step === 1 ?
        <div className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
              <Trash2 className="h-5 w-5 text-red-500" />
            </div>
            <h4
            style={{
              fontFamily: "'Cormorant Garamond', serif"
            }}
            className="text-xl text-[#1C1C28] mb-2">

              Delete {itemType}?
            </h4>
            <p className="text-sm text-[#8A8A8A] mb-6">
              Are you sure you want to delete{' '}
              <span className="font-medium text-[#5A5A5A]">"{itemName}"</span>?
            </p>
            <div className="flex items-center gap-3 justify-center">
              <button
              onClick={() => {
                onCancel();
                setStep(1);
              }}
              className="px-5 py-2 text-sm font-medium text-[#5A5A5A] hover:text-[#1C1C28] transition-colors">

                Cancel
              </button>
              <button
              onClick={() => setStep(2)}
              className="px-5 py-2 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-none transition-colors">

                Delete
              </button>
            </div>
          </div> :

        <div className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
              <Trash2 className="h-5 w-5 text-red-600" />
            </div>
            <h4
            style={{
              fontFamily: "'Cormorant Garamond', serif"
            }}
            className="text-xl text-[#1C1C28] mb-2">

              Are you absolutely sure?
            </h4>
            <p className="text-sm text-[#8A8A8A] mb-6">
              This action cannot be undone.{' '}
              <span className="font-medium text-[#5A5A5A]">"{itemName}"</span>{' '}
              will be permanently removed.
            </p>
            <div className="flex items-center gap-3 justify-center">
              <button
              onClick={() => {
                onCancel();
                setStep(1);
              }}
              className="px-5 py-2 text-sm font-medium text-[#5A5A5A] hover:text-[#1C1C28] transition-colors">

                Cancel
              </button>
              <button
              onClick={() => {
                onConfirm();
                setStep(1);
              }}
              className="px-5 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-none transition-colors">

                Yes, Delete Forever
              </button>
            </div>
          </div>
        }
      </div>
    </div>);

}