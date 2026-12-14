export function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <div
      data-reveal=""
      className="h-full"
      style={{ animationDelay: delay + "s" }}
    >
      {children}
    </div>
  );
}

export function Count({ value }: { value: string }) {
  return (
    <strong>
      <span className="sr-only">{value}</span>
      <span aria-hidden data-count={value}>
        {value}
      </span>
    </strong>
  );
}
