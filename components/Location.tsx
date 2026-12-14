import SectionHeading from "./SectionHeading";

export default function Location() {
  return (
    <section id="location" className="px-6 pt-12 lg:px-12 lg:pt-[166px]">
      <SectionHeading eyebrow="Location" title="Where are we located?">
        Cavtat, Dubrovnik-Neretva County, Croatia · 200 m to the promenade · 7
        km to Dubrovnik Airport
      </SectionHeading>
      <div className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-xl border border-gray-200">
        <iframe
          title="Map showing Green Leaf Apartments in Cavtat"
          src="https://maps.google.com/maps?q=42.579888%2C18.2275215&t=&z=14&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="360"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block"
        />
      </div>
    </section>
  );
}
