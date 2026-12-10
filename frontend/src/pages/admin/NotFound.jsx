export function NotFound() {
  return (
    <div className="container py-5">
      <div className="alert alert-warning d-flex align-items-center gap-2" role="alert">
        <i className="bi bi-exclamation-triangle-fill fs-5"></i>
        <div>Página não encontrada.</div>
      </div>
    </div>
  );
}