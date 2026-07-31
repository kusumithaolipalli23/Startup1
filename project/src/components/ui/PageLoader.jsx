export default function PageLoader() {
  return (
    <div className="page-loader">
      <div className="loader-ring" />
      <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Loading CareerPilot AI...</span>
    </div>
  );
}
