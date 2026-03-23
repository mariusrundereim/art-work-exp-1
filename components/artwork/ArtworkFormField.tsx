type Props = {
  label: string;
  error?: string;
  children: React.ReactNode;
};

export default function ArtworkFormField({ label, error, children }: Props) {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-slate-700">{label}</label>
      {children}
      {error ? (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
