export function PaperPlane() {
  return (
    <g stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round">
      <path d="M4 26 106 3 44 74 34 43Z" fill="var(--paper-gold)" />
      <path d="M34 43 106 3 44 74Z" fill="var(--fold)" />
      <path d="M44 74 51 50 106 3Z" fill="var(--ink)" />
      <path d="M106 3 51 50 85 65Z" fill="var(--paper-gold)" />
      <path d="M8 26 98 6 40 24Z" stroke="none" fill="white" opacity=".58" />
    </g>
  );
}
