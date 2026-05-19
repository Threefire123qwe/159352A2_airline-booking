export default function Breadcrumbs({ items }) {
  return (
    <nav className="mb-6 text-sm font-medium text-slate-500">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <span key={item.label}>
            {item.href && !isLast ? (
              <a href={item.href} className="hover:text-blue-600">
                {item.label}
              </a>
            ) : (
              <span className="text-slate-900">{item.label}</span>
            )}

            {!isLast && <span className="mx-2">›</span>}
          </span>
        );
      })}
    </nav>
  );
}