export default function SectionHeader({ kicker, title, accent, subtitle, className = '' }) {
  return (
    <div className={`sh reveal ${className}`.trim()}>
      {kicker && <p className="kicker">{kicker}</p>}
      <h2>
        {title}
        {accent ? (
          <>
            {' '}
            <span>{accent}</span>
          </>
        ) : null}
      </h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
