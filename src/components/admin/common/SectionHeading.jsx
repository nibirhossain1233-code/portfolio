export default function SectionHeading({ title, description }) {
  return (
    <div className="mb-7">
      <h2 className="text-xl font-bold text-white md:text-2xl">
        {title}
      </h2>

      {description && (
        <p className="mt-2 text-sm text-[#707070]">
          {description}
        </p>
      )}
    </div>
  );
}