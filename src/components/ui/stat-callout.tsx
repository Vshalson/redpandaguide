interface StatCalloutProps {
  value: string;
  label: string;
}

export function StatCallout({ value, label }: StatCalloutProps) {
  return (
    <div className="text-center my-8">
      <p className="font-serif text-4xl sm:text-5xl text-teal leading-none">{value}</p>
      <p className="mt-2 text-sm text-warm-gray">{label}</p>
    </div>
  );
}
