export default function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="font-semibold tracking-wide text-primary-700">{eyebrow}</p>
      <h2 className="mt-3.5 text-3xl font-semibold tracking-tight text-gray-900 md:text-4xl lg:text-5xl lg:leading-[52px]">
        {title}
      </h2>
      {children && (
        <p className="mt-6 leading-8 tracking-tight text-gray-600 lg:text-lg">
          {children}
        </p>
      )}
    </div>
  );
}
