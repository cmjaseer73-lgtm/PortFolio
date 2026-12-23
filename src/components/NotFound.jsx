import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound({ onGoHome }) {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="glass max-w-md p-8 text-center">
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[image:var(--g)] text-white">
          <Compass className="h-7 w-7" />
        </div>
        <div className="text-xs font-bold uppercase tracking-widest text-[var(--a)]">Error 404</div>
        <h1 className="mt-2 text-3xl font-bold">Page not found</h1>
        <p className="mt-2 text-sm text-[var(--mut)]">
          The page you are looking for does not exist or has been moved.
        </p>
        <a
          href="/"
          onClick={(e) => {
            if (onGoHome) {
              e.preventDefault();
              onGoHome();
            }
          }}
          className="btn p mt-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </a>
      </div>
    </main>
  );
}
