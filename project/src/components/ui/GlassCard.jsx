export default function GlassCard({ children, className = '', hover = true, style = {} }) {
  return (
    <div className={`${hover ? 'glass-card' : 'glass-card-static'} ${className}`} style={style}>
      {children}
    </div>
  );
}
