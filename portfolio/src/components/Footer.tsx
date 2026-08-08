export default function Footer() {
  return (
    <footer className="border-t border-border py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-muted">
        <p>© {new Date().getFullYear()} James Mbugua. Built with React.</p>
        <p className="text-muted/70">Designed &amp; developed by James Mbugua</p>
      </div>
    </footer>
  );
}
