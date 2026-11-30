import { Mic, MicOff, Send } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Props {
  listening: boolean;
  supported: boolean;
  hint: string;
  listeningHint: string;
  demoPlaceholder: string;
  sendLabel: string;
  error: string | null;
  onStart: () => void;
  onStop: () => void;
  onDemoSubmit: (text: string) => void;
}

export default function MicButton({
  listening,
  supported,
  hint,
  listeningHint,
  demoPlaceholder,
  sendLabel,
  error,
  onStart,
  onStop,
  onDemoSubmit,
}: Props) {
  const [demoText, setDemoText] = useState('');

  const submit = () => {
    const v = demoText.trim();
    if (!v) return;
    onDemoSubmit(v);
    setDemoText('');
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <Button
        onClick={listening ? onStop : onStart}
        aria-label={listening ? 'Stop listening' : 'Start listening'}
        variant="default"
        className={`relative flex h-20 w-20 items-center justify-center rounded-full text-primary-foreground shadow-lg transition-all duration-200 ${
          listening
            ? 'bg-destructive shadow-destructive/20 hover:bg-destructive/90'
            : 'bg-success shadow-success/20 hover:bg-success/90'
        } ${!supported && 'grayscale'}`}
      >
        {listening && (
          <span className="absolute inset-0 animate-ping rounded-full bg-destructive/30" />
        )}
        {supported ? <Mic size={30} strokeWidth={2.2} /> : <MicOff size={30} strokeWidth={2.2} />}
      </Button>
      <p className={`text-xs font-medium ${listening ? 'text-destructive' : 'text-muted-foreground'}`}>
        {listening ? listeningHint : hint}
      </p>
      {error && (
        <p className="max-w-xs rounded-lg bg-destructive/10 px-3 py-2 text-center text-xs font-medium text-destructive">
          {error}
        </p>
      )}
      <div className="flex w-full items-center gap-2">
        <Input
          value={demoText}
          onChange={(e) => setDemoText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder={demoPlaceholder}
          aria-label={demoPlaceholder}
          className="h-10 min-w-0 flex-1 rounded-xl border-border bg-background text-sm"
        />
        <Button
          onClick={submit}
          className="h-10 rounded-xl px-3.5 text-sm font-semibold"
        >
          <Send size={14} />
          {sendLabel}
        </Button>
      </div>
    </div>
  );
}
