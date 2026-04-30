export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-black px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 opacity-30">
        <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-center md:text-left">
          DEBATEBOT — AI DEBATE ENGINE v1.0.4
        </div>
        <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-center md:text-right">
          NO DATA STORED. NO ACCOUNTS. JUST ARGUMENTS.
        </div>
      </div>
    </footer>
  );
}
