export default function StatusBar() {
  return (
    <div className="status-bar" aria-hidden="true">
      <span>9:41</span>
      <span className="status-icons">
        <span className="dots"><i /><i /><i /></span>
        <span className="battery" />
      </span>
    </div>
  );
}
