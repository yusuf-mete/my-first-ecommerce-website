export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  large = false,
}) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      {eyebrow && (
        <p
          className={
            large ? 'text-sm font-bold text-primary' : 'text-xl text-muted'
          }
        >
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`max-w-64 font-bold md:max-w-none ${large ? 'text-4xl leading-tight' : 'text-2xl leading-8'}`}
      >
        {title}
      </h2>
      <p className="max-w-64 text-sm leading-5 text-muted md:max-w-lg">
        {description}
      </p>
    </div>
  );
}
