import { Bot, Check, User, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Msg {
  id: string;
  role: 'assistant' | 'user' | 'system';
  text: string;
  time: string;
}

interface Props {
  messages: Msg[];
  liveTranscript: string;
  listening: boolean;
  confirmYesLabel: string;
  confirmNoLabel: string;
  showConfirmButtons: boolean;
  onConfirm: (yes: boolean) => void;
  strings: {
    guard: string;
    resident: string;
  };
}

function timeStr(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function Conversation({
  messages,
  liveTranscript,
  listening,
  confirmYesLabel,
  confirmNoLabel,
  showConfirmButtons,
  onConfirm,
  strings,
}: Props) {
  return (
    <div className="flex flex-col gap-2.5">
      {messages.map((m) => {
        if (m.role === 'system') {
          return (
            <div key={m.id} className="flex justify-center">
              <span className="rounded-full bg-navy-50 px-3 py-1 text-[11px] font-medium text-navy-500">
                {m.text}
              </span>
            </div>
          );
        }
        const isAssistant = m.role === 'assistant';
        return (
          <div key={m.id} className={`flex gap-2 ${isAssistant ? '' : 'flex-row-reverse'}`}>
            <div
              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                isAssistant ? 'bg-primary' : 'bg-success'
              }`}
            >
              {isAssistant ? (
                <Bot size={13} className="text-primary-foreground" />
              ) : (
                <User size={13} className="text-success-foreground" />
              )}
            </div>
            <div className={`max-w-[80%] ${isAssistant ? '' : 'items-end'}`}>
              <div
                className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  isAssistant
                    ? 'rounded-tl-md bg-navy-50 text-navy-900'
                    : 'rounded-tr-md bg-success text-success-foreground'
                }`}
              >
                {m.text}
              </div>
              <p className={`mt-0.5 text-[10px] text-navy-400 ${isAssistant ? '' : 'text-right'}`}>
                {timeStr(m.time)}
              </p>
            </div>
          </div>
        );
      })}

      {showConfirmButtons && (
        <div className="mt-1 flex gap-2 pl-9">
          <Button
            onClick={() => onConfirm(true)}
            className="rounded-xl bg-success px-4 py-2 text-sm font-semibold text-success-foreground shadow-sm hover:bg-success/90"
          >
            <Check size={15} strokeWidth={2.5} />
            {confirmYesLabel}
          </Button>
          <Button
            onClick={() => onConfirm(false)}
            variant="outline"
            className="rounded-xl border-border bg-card px-4 py-2 text-sm font-semibold text-foreground"
          >
            <X size={15} strokeWidth={2.5} />
            {confirmNoLabel}
          </Button>
        </div>
      )}

      {listening && liveTranscript && (
        <div className="flex justify-end">
          <div className="max-w-[80%] rounded-2xl rounded-tr-md border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm italic text-emerald-900">
            {liveTranscript}
            <span className="ml-1 inline-block h-3.5 w-0.5 animate-pulse bg-emerald-600 align-middle" />
          </div>
        </div>
      )}
    </div>
  );
}
