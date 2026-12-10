export default function Loading() {
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center gap-6 px-6">
      <div className="skeleton h-8 w-48 rounded-full" />
      <div className="skeleton h-16 w-full max-w-3xl rounded-2xl" />
      <div className="skeleton h-16 w-2/3 max-w-2xl rounded-2xl" />
      <div className="skeleton h-11 w-44 rounded-full" />
    </div>
  );
}
