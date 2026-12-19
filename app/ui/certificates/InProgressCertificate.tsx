import {
  certificateCardClass,
  certificateShadow,
} from "@/app/ui/certificates/certificateStyles";

export type InProgressCertificateProps = {
  title: string;
  status: string;
  /** 0–100. Width of the aqua → orange bar. */
  progress: number;
};

const InProgressCertificate = ({
  title,
  status,
  progress,
}: InProgressCertificateProps) => {
  const width = Math.min(100, Math.max(0, progress));

  return (
    <article
      className={`${certificateCardClass} cert-progress-bg flex flex-col`}
      style={{ boxShadow: certificateShadow }}
      aria-busy="true"
      aria-label={`${title}, ${status}`}
    >
      <div className="flex flex-col p-4">
        <p className="max-w-none text-[15px] font-bold uppercase tracking-[0.12em] text-accent">
          {title}
        </p>
        <p className="mt-1 max-w-none text-[12px] text-aqua">{status}</p>
        <div
          className="mt-3 h-2.5 w-full bg-secondary"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={width}
          aria-label={status}
        >
          <div
            className="h-full bg-gradient-to-r from-aqua to-primary"
            style={{ minWidth: `${width}px` }}
          />
        </div>
      </div>
    </article>
  );
};

export default InProgressCertificate;
