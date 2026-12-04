export default function Footer() {
  return (
    <footer className="footer">
      <div className="container-x">
        <p>
          © {new Date().getFullYear()} Abider Mifta — Built with React, Express,
          and MySQL. <span className="heart">♥</span>
        </p>
      </div>
    </footer>
  );
}
