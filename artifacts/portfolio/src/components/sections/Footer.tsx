export function Footer() {
  return (
    <footer className="py-8 border-t border-slate-800 bg-slate-950 text-center">
      <div className="container mx-auto px-6">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Risqi Apriansah. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
