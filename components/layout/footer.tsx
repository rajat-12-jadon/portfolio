export function Footer() {
  return (
    <footer className="section-padding pt-6">
      <div className="container-max">
        <div className="glass rounded-2xl px-4 py-5 text-center text-sm text-muted sm:px-6">
          © {new Date().getFullYear()} Rajat Jadon. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
