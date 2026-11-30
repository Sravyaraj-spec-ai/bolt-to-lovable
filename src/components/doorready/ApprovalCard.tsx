import { AlertTriangle, Check, PackageCheck, ShieldCheck, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { PartialParse } from '@/lib/doorready/types';

interface Props {
  parsed: PartialParse;
  title: string;
  codWarning: string;
  prepaidNote: string;
  approvalLabel: string;
  approved: boolean | null;
  onApprove: () => void;
  onReject: () => void;
}

const chip =
  'rounded-lg bg-navy-50 px-2.5 py-1 text-[11px] font-semibold text-navy-700';

export default function ApprovalCard({
  parsed,
  title,
  codWarning,
  prepaidNote,
  approvalLabel,
  approved,
  onApprove,
  onReject,
}: Props) {
  const isCod = parsed.paymentType === 'cod';

  return (
    <div className="rounded-2xl border border-warning/25 bg-warning-soft p-4 shadow-sm">
      <div className="flex items-center gap-2">
        <AlertTriangle size={16} className="text-warning" />
        <h3 className="text-sm font-bold text-foreground">{title}</h3>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-card p-3 text-sm">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-navy-400">Flat</p>
          <p className="font-bold text-foreground">{parsed.flat}</p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-navy-400">Courier</p>
          <p className="font-bold text-foreground">{parsed.courier}</p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-navy-400">Payment</p>
          <p className="font-bold text-foreground">{isCod ? 'COD' : 'Prepaid'}</p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-navy-400">Amount</p>
          <p className="font-bold text-foreground">
            {isCod && parsed.amount != null ? `₹${parsed.amount}` : '—'}
          </p>
        </div>
      </div>

      {isCod ? (
        <div className="mt-3">
          <p className="text-xs font-semibold text-warning-foreground">{codWarning}</p>
          <p className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-navy-400">
            {approvalLabel}
          </p>
          <div className="mt-1.5 flex gap-2">
            <Button
              onClick={onApprove}
              disabled={approved !== null}
              className={`flex-1 rounded-xl bg-success px-3 py-2.5 text-sm font-semibold text-success-foreground hover:bg-success/90 ${
                approved !== null ? 'cursor-default opacity-80' : ''
              }`}
            >
              <Check size={16} strokeWidth={2.5} />
              Approve
            </Button>
            <Button
              onClick={onReject}
              disabled={approved !== null}
              variant="destructive"
              className={`flex-1 rounded-xl px-3 py-2.5 text-sm font-semibold ${
                approved !== null ? 'cursor-default opacity-80' : ''
              }`}
            >
              <X size={16} strokeWidth={2.5} />
              Reject
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-success-soft px-3 py-2.5">
          <ShieldCheck size={16} className="shrink-0 text-success" />
          <p className="text-xs font-semibold text-success-contrast">{prepaidNote}</p>
        </div>
      )}
    </div>
  );
}

export function PendingParcelRow({ id, flat, courier, payment }: { id: string; flat: string; courier: string; payment: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5">
      <PackageCheck size={16} className="shrink-0 text-success" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-navy-900">
          {flat} · {courier}
        </p>
        <p className="text-[11px] text-navy-500">
          {payment} · {id}
        </p>
      </div>
    </div>
  );
}
