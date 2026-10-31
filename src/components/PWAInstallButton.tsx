import React, { useState } from 'react';
import { Download, Smartphone, Share, PlusSquare, CheckCircle, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, promptInstall } = usePWAInstall();
  const [showIosGuide, setShowIosGuide] = useState(false);

  const handleClick = async () => {
    if (isInstalled) return;

    if (isIOS) {
      setShowIosGuide(true);
      return;
    }

    if (isInstallable) {
      await promptInstall();
    } else {
      // Fallback for browsers that don't trigger beforeinstallprompt directly
      setShowIosGuide(true);
    }
  };

  if (isInstalled) {
    return (
      <div className="hidden md:flex items-center space-x-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-semibold border border-emerald-200">
        <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
        <span>PWA Installed</span>
      </div>
    );
  }

  return (
    <>
      <button
        onClick={handleClick}
        className="flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-xs transition-transform active:scale-95 group"
        title="Install Kisan Sahayak AI on your phone or desktop for instant offline access in agricultural fields"
      >
        <Download className="w-3.5 h-3.5 text-emerald-200 group-hover:-translate-y-0.5 transition-transform" />
        <span className="hidden sm:inline">Install App</span>
        <span className="sm:hidden">Install</span>
      </button>

      {/* iOS & Manual Installation Modal */}
      {showIosGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full shadow-2xl border border-emerald-100">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-2 text-emerald-800 font-bold text-base">
                <Smartphone className="w-5 h-5 text-emerald-600" />
                <span>Install Kisan Sahayak AI</span>
              </div>
              <button
                onClick={() => setShowIosGuide(false)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-gray-600 mt-2">
              Install this app on your home screen for one-tap access and full offline support in remote farming fields:
            </p>

            <div className="mt-4 space-y-3 bg-stone-50 p-3.5 rounded-xl border border-stone-200 text-xs text-gray-700">
              <div className="flex items-start space-x-2.5">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                  1
                </div>
                <div>
                  Tap the <span className="font-bold inline-flex items-center gap-1 text-emerald-800"><Share className="w-3.5 h-3.5 inline" /> Share</span> button in your browser toolbar.
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                  2
                </div>
                <div>
                  Scroll down and tap <span className="font-bold inline-flex items-center gap-1 text-emerald-800"><PlusSquare className="w-3.5 h-3.5 inline" /> Add to Home Screen</span>.
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                  3
                </div>
                <div>
                  Tap <span className="font-bold text-emerald-800">Add</span> to launch full-screen with offline storage active.
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowIosGuide(false)}
              className="mt-4 w-full py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
};
