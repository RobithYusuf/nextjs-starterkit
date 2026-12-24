/** Read-only label/value pairs in two columns. */
export default function DetailList({
  items,
}: {
  items: { label: string; value: string }[];
}) {
  return (
    <dl className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
      {items.map(({ label, value }) => (
        <div key={label}>
          <dt className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
            {label}
          </dt>
          <dd className="text-sm font-medium text-gray-800 dark:text-white/90">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
