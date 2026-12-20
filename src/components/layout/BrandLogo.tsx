export default function BrandLogo({ className = '' }: { className?: string }) {
  return (
    <img
      src="/images/klovah-logo.png"
      alt="Klovah"
      width={900}
      height={135}
      className={`brand-logo ${className}`}
      draggable={false}
    />
  );
}
