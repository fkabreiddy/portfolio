export function Divider() {
  return (
    <div aria-hidden="true" className="flex items-center gap-1 my-3">
      {[0, 1, 2].map((i) => (
        <span key={i} className="block size-1 rounded-full bg-neutral-700" />
      ))}
    </div>
  );
}
