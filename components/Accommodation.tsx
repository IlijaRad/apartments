import { PhotoButton } from "@/components/Gallery";
import { apartments } from "@/app/property";

export default function Accommodation() {
  return (
    <section id="accommodation" className="pt-16 lg:pt-[140px]">
      <div className="px-6 lg:px-12">
        <h2 className="text-center font-semibold tracking-wide text-primary-700">
          Accommodation
        </h2>
        <h3 className="mt-4 text-center text-3xl font-semibold tracking-tight text-gray-900 md:text-4xl lg:mt-3.5 lg:text-5xl lg:leading-[52px]">
          Pick a place that fits you
        </h3>
        <p className="mt-6 text-center text-base tracking-tight text-gray-600 lg:text-lg lg:leading-8">
          Choose from two comfortable studios, each with garden views.
        </p>
      </div>
      <div className="mx-auto mt-8 grid max-w-[1360px] gap-y-8 lg:mt-[112px] lg:grid-cols-2 lg:gap-x-6 lg:px-6">
        {apartments.map((apartment) => (
          <article
            id={`studio-${apartment.id}`}
            key={apartment.id}
            className="border-y border-gray-200 lg:rounded-2xl lg:border"
          >
            <PhotoButton
              src={apartment.image}
              alt={apartment.alt}
              sizes="(max-width: 1023px) 100vw, (max-width: 1360px) 50vw, 644px"
              className="block h-[360px] w-full lg:rounded-t-2xl"
            />{" "}
            <div className="shrink-0 px-6 py-5 lg:px-9 lg:py-7">
              <h3 className="text-lg font-semibold text-gray-900 lg:text-2xl">
                {apartment.title}
              </h3>
              <p className="mt-3.5 text-sm leading-7 text-gray-600 lg:text-base">
                {apartment.description}
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-gray-100 py-5 text-sm">
                <div>
                  <dt className="text-gray-500">Guests</dt>
                  <dd className="mt-1 font-medium">
                    Up to 3 · 1 bedroom · 1 bathroom
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-500">View</dt>
                  <dd className="mt-1 font-medium">Garden</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Size</dt>
                  <dd className="mt-1 font-medium">35 m² · 377 ft²</dd>
                </div>
              </dl>
              <h4 className="mt-6 text-sm font-semibold text-gray-700">
                Apartment features
              </h4>
              <ul className="mt-3 flex flex-wrap gap-3">
                {apartment.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="rounded-md border border-gray-200 px-4 py-1.5 text-sm font-medium text-gray-700"
                  >
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
