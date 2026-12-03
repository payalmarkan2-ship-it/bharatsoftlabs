import {useEffect} from 'react';
import {ArrowUpRight, Check, Mail, X} from 'lucide-react';
import type {PublishedApp} from '../data/studioData';
import {StudioImage} from './StudioImage';

interface AppDetailModalProps {
  app: PublishedApp | null;
  onClose: () => void;
  onInquireSimilar: (appName: string) => void;
}

export function AppDetailModal({app, onClose, onInquireSimilar}: AppDetailModalProps) {
  useEffect(() => {
    if (!app) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [app, onClose]);

  if (!app) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-app-title"
    >
      <div
        className="w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <span>{app.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{app.targetSdk}</span>
            </div>
            <h3 id="modal-app-title" className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              {app.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close application details"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-[#1E40AF] shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 space-y-6">
          {app.image && (
            <div className="aspect-4/3 w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
              <StudioImage
                src={app.image}
                alt={`${app.name} showcase`}
                title={app.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div>
            <p className="text-base text-slate-700 leading-relaxed">{app.summary}</p>
          </div>

          <div className="border-t border-slate-200 pt-5">
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Engineering Highlights</h4>
            <ul className="space-y-2.5">
              {app.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                  <Check className="w-4 h-4 text-[#1E40AF] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-200 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs text-slate-500 mb-0.5">Technical Stack</div>
              <div className="text-sm font-mono text-slate-800">{app.stack}</div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <a
            href={app.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View on Google Play</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => {
              onInquireSimilar(app.name);
              onClose();
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1E40AF] text-white text-sm font-medium hover:bg-[#1E3A8A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] whitespace-nowrap shrink-0"
          >
            <Mail className="w-4 h-4" />
            <span>Inquire About Similar App</span>
          </button>
        </div>
      </div>
    </div>
  );
}
