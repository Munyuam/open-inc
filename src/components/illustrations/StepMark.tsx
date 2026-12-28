type StepMarkProps = {
  step: 1 | 2 | 3 | 4 | 5 | 6;
};

export function StepMark({ step }: StepMarkProps) {
  const isAmber = step % 2 === 0;
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="56" height="56" fill={isAmber ? "#4da8ff" : "#1c1c1c"} />
      {step === 1 ? (
        <>
          <circle cx="28" cy="28" r="12" fill="none" stroke={isAmber ? "#1c1c1c" : "#4da8ff"} strokeWidth="4" />
          <circle cx="28" cy="28" r="4" fill={isAmber ? "#1c1c1c" : "#4da8ff"} />
        </>
      ) : null}
      {step === 2 ? (
        <>
          <rect x="14" y="14" width="28" height="28" fill="none" stroke="#1c1c1c" strokeWidth="4" />
          <rect x="26" y="14" width="4" height="28" fill="#1c1c1c" />
          <rect x="14" y="26" width="28" height="4" fill="#1c1c1c" />
        </>
      ) : null}
      {step === 3 ? (
        <>
          <rect x="14" y="30" width="8" height="12" fill="#4da8ff" />
          <rect x="24" y="22" width="8" height="20" fill="#4da8ff" />
          <rect x="34" y="14" width="8" height="28" fill="#4da8ff" />
        </>
      ) : null}
      {step === 4 ? (
        <path d="M12 30H20L25 18L31 38L36 26H44" fill="none" stroke="#1c1c1c" strokeWidth="4" />
      ) : null}
      {step === 5 ? (
        <>
          <circle cx="28" cy="28" r="14" fill="none" stroke="#4da8ff" strokeWidth="4" />
          <path d="M28 14A14 14 0 0 1 42 28H28Z" fill="#4da8ff" />
        </>
      ) : null}
      {step === 6 ? (
        <>
          <rect x="14" y="16" width="28" height="28" fill="none" stroke="#1c1c1c" strokeWidth="4" />
          <path d="M22 30L27 35L36 24" fill="none" stroke="#1c1c1c" strokeWidth="4" />
        </>
      ) : null}
    </svg>
  );
}
