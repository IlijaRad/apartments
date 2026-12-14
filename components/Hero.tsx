import Image from "next/image";
import { heroPhotos } from "@/app/property";

export default function Hero() {
  return (
    <section id="home" className="overflow-hidden pt-12 md:pt-[110px]">
      <div className="px-6 lg:px-12">
        <h1 className="mx-auto max-w-5xl text-center text-3xl font-semibold tracking-tight text-gray-900 md:text-5xl lg:text-7xl">
          A quieter way to discover the Adriatic
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-center text-base text-gray-600 lg:text-lg">
          Stay in a welcoming garden-view studio, just 200 m from Cavtat
          Promenade and 7 km from Dubrovnik Airport.
        </p>
      </div>
      <a
        href="#contact"
        className="mx-auto mt-6 block w-fit rounded-lg border border-gray-200 px-6 py-2.5 text-sm font-semibold tracking-tight text-gray-700 transition-colors hover:bg-gray-50 md:px-7 md:text-base lg:mt-10 lg:text-lg"
      >
        Make a reservation now
      </a>
      <div className="-mx-4 mt-16 flex justify-center gap-x-0.5 md:-mx-8 md:mt-[140px] md:gap-x-2 lg:gap-x-4 xl:gap-x-10">
        {heroPhotos.map(({ src, alt }, index) => (
          <div
            key={src}
            className={[
              index % 2 ? "mt-8 md:mt-16" : "",
              "relative aspect-[3/4] min-w-0 flex-1 self-start",
              index > 2 ? "hidden md:block" : "",
            ].join(" ")}
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 767px) 36vw, 22vw"
              loading={index < 3 ? "eager" : "lazy"}
              fetchPriority={index === 0 || index === 2 ? "high" : "auto"}
              className="rounded-md object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
