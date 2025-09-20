import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center">
      <div className="text-center">
        <div className="text-4xl font-bold mb-2">404</div>
        <p className="mb-4">Page not found</p>
        <Link to="/" className="px-3 py-2 border rounded">Go Home</Link>
      </div>
    </div>
  );
}
