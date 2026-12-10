export default function Footer() {
  return (
    <footer className="footer">
      <div className="cx">
        <p>
          © {new Date().getFullYear()} <span className="gold">Abider Mifta</span>
          {' '}— Built with React &amp; Vite, deployed on Vercel.
        </p>
      </div>
    </footer>
  );
}
