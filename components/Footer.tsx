import Logo from "./Logo";
import Link from "next/link";
import { apartments } from "@/app/property";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-gray-200 bg-gray-50 pt-12 pb-20 lg:mt-[132px]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 sm:grid-cols-2 min-[56rem]:flex min-[56rem]:justify-between">
          <div>
            <h3 className="text-sm font-semibold text-gray-700">
              Social Media
            </h3>
            <div className="mt-6 flex flex-col gap-4 text-sm">
              <a
                className="site-link"
                href="https://www.facebook.com/profile.php?id=100070729604791"
                target="_blank"
                rel="noreferrer"
              >
                Facebook
              </a>
              <a
                className="site-link"
                href="https://www.instagram.com/greenolive.apartments/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
              <a
                className="site-link"
                href="https://www.google.com/maps/place/Green+Olive+Apartments+-+Cavtat/@42.579888,18.2275215,15z/"
                target="_blank"
                rel="noreferrer"
              >
                Google Maps
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-700">
              Contact information
            </h3>
            <div className="mt-6 flex flex-col gap-3 text-sm">
              <a
                className="site-link"
                href="mailto:vacation-rental@outlook.com"
              >
                vacation-rental@outlook.com
              </a>
              <a className="site-link" href="tel:+385916117498">
                +385 91 611 7498
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-700">
              Accommodation
            </h3>
            <div className="mt-6 flex flex-col gap-4 text-sm">
              {apartments.map((apartment) => (
                <a
                  key={apartment.id}
                  className="site-link"
                  href={`#studio-${apartment.id}`}
                >
                  {apartment.title}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-700">Explore</h3>
            <div className="mt-6 flex flex-col gap-4 text-sm">
              <a className="site-link" href="#about">
                About Us
              </a>
              <a className="site-link" href="#location">
                Location
              </a>
              <a className="site-link" href="#testimonials">
                Testimonials
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 grid justify-items-start gap-4 border-t border-gray-200 pt-8 sm:grid-cols-2 sm:items-center sm:gap-10 min-[56rem]:flex min-[56rem]:justify-between">
          <Link href="#home">
            <Logo />
          </Link>
          <div className="text-sm font-medium leading-8 text-gray-500 sm:max-[56rem]:leading-6 sm:max-[56rem]:[&>span]:block">
            Copyright © {new Date().getFullYear()}{" "}
            <span className="hidden xs:inline">
              Green Leaf Studio Apartments
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
