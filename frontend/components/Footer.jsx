export default function Footer() {
  return (
    <footer className="mt-12 py-8">
      <div className="max-w-6xl mx-auto px-6 text-center text-slate-600">
        <p>© {new Date().getFullYear()} DishHub — All rights reserved.</p>
      </div>
    </footer>
  );
}
