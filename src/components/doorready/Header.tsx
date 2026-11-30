import { Building2, Languages, Radio, RotateCcw, ShieldCheck, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LANG_LABELS, t } from '@/lib/doorready/i18n';
import type { Language, Role } from '@/lib/doorready/types';

interface Props {
  language: Language;
  role: Role;
  onLanguageChange: (l: Language) => void;
  onRoleChange: (r: Role) => void;
  onReset: () => void;
}

export default function Header({ language, role, onLanguageChange, onRoleChange, onReset }: Props) {
  const S = t(language);
  const roleBtn = (r: Role, label: string, Icon: typeof ShieldCheck) => (
    <Button
      key={r}
      onClick={() => onRoleChange(r)}
      aria-pressed={role === r}
      variant={role === r ? 'default' : 'secondary'}
      size="sm"
      className="h-8 rounded-full px-3 text-xs"
    >
      <Icon size={13} strokeWidth={2.5} />
      {label}
    </Button>
  );

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto max-w-2xl px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
              <Building2 size={18} className="text-success" strokeWidth={2.2} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-foreground">DoorReady</h1>
                <span className="hidden items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-success sm:flex">
                  <Radio size={10} className="animate-pulse" />
                  {S.headerStatus}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground">{S.tagline}</p>
            </div>
          </div>
          <Button
            onClick={onReset}
            title={S.reset}
            aria-label={S.reset}
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground"
          >
            <RotateCcw size={15} />
          </Button>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 rounded-full bg-secondary p-1">
            {roleBtn('guard', S.guard, ShieldCheck)}
            {roleBtn('resident', S.resident, User)}
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <Languages size={15} className="text-muted-foreground" />
            <div className="flex overflow-hidden rounded-full border border-border">
              {(['en', 'hi', 'te'] as Language[]).map((l, i) => (
                <Button
                  key={l}
                  onClick={() => onLanguageChange(l)}
                  aria-pressed={language === l}
                  variant={language === l ? 'default' : 'ghost'}
                  size="sm"
                  className={`h-7 rounded-none px-2.5 text-[11px] ${
                    i > 0 ? 'border-l border-border' : ''
                  } ${language === l ? 'bg-success text-success-foreground hover:bg-success/90' : ''}`}
                >
                  {LANG_LABELS[l]}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
