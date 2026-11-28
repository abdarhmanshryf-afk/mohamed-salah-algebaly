type LogoMarkProps = {
  /** wrapper class name; defaults to the light-page header mark */
  className?: string;
};

/** The Motqin mark. Transparent vector, so it reads on light headers and on the light tile used in dark sidebars. */
export default function LogoMark({ className = "nq-logo-mark" }: LogoMarkProps) {
  return (
    <span className={className} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icons/motqin-icon.svg" alt="" />
    </span>
  );
}
