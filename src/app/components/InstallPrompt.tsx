import { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      setShowPrompt(false);
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
  };

  // iOS-specifik instruktion
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);

  if (!showPrompt && !isIOS) return null;

  if (isIOS) {
    return (
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 shadow-lg z-50">
        <button
          onClick={handleDismiss}
          className="absolute top-2 right-2 p-1 hover:bg-accent rounded"
        >
          <X className="size-4" />
        </button>
        <div className="flex gap-3 items-start max-w-2xl mx-auto">
          <Download className="size-5 text-primary shrink-0 mt-1" />
          <div className="flex-1">
            <div className="font-medium mb-1">Installera appen</div>
            <p className="text-sm text-muted-foreground">
              För att installera på iPhone: Tryck på <strong>Dela</strong> knappen (
              <svg className="inline size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              ) och välj sedan <strong>"Lägg till på hemskärmen"</strong>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 bg-card border border-border rounded-lg p-4 shadow-lg z-50 max-w-md mx-auto">
      <button
        onClick={handleDismiss}
        className="absolute top-2 right-2 p-1 hover:bg-accent rounded"
      >
        <X className="size-4" />
      </button>
      <div className="flex gap-3 items-start pr-6">
        <Download className="size-5 text-primary shrink-0 mt-1" />
        <div className="flex-1">
          <div className="font-medium mb-1">Installera appen</div>
          <p className="text-sm text-muted-foreground mb-3">
            Installera träningsappen för enklare åtkomst och offlineanvändning
          </p>
          <button
            onClick={handleInstall}
            className="bg-primary text-primary-foreground px-4 py-2 rounded hover:opacity-90 transition-opacity text-sm"
          >
            Installera nu
          </button>
        </div>
      </div>
    </div>
  );
}
