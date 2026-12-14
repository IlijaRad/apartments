import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section id="contact" className="px-6 pt-20 lg:px-12 lg:pt-[166px]">
      <SectionHeading eyebrow="Contact us" title="Get in contact with us">
        For dates, availability and rates, contact us directly and we’ll be
        happy to help.
      </SectionHeading>
      <div className="mx-auto grid max-w-4xl gap-12 pt-12 md:grid-cols-2">
        <div className="border-gray-200 text-center md:border md:px-6 md:py-12">
          <h3 className="text-2xl font-semibold text-gray-900">
            Where are we located?
          </h3>
          <p className="mx-auto mt-6 max-w-xs text-sm font-medium text-gray-700">
            Cavtat, Dubrovnik-Neretva County, Croatia
          </p>
          <p className="mt-3 text-sm text-gray-600">200 m from the promenade</p>
        </div>
        <div className="border-gray-200 text-center md:border md:px-6 md:py-12">
          <h3 className="text-2xl font-semibold text-gray-900">
            How to contact us?
          </h3>
          <div className="mt-8 flex justify-center gap-3 text-sm md:text-base">
            <span className="font-medium">Phone:</span>
            <a href="tel:+385916117498" className="text-gray-700">
              +385 91 611 7498
            </a>
          </div>
          <div className="mt-4 flex justify-center gap-3 text-sm md:text-base">
            <span className="font-medium">Email:</span>
            <a
              href="mailto:vacation-rental@outlook.com"
              className="text-gray-700"
            >
              vacation-rental@outlook.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
