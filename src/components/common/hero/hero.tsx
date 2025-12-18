import Link from "next/link";
import Image from "next/image";

import BannerDesktop from "../../../../public/img/banner/banner-desktop.webp";
import BannerMobile from "../../../../public/img/banner/banner-mobile.webp";

export default function Hero() {
  return (
    <div className="px-3 p-2 mt-10 md:p-7 md:mt-10 lg:p-14 lg:mt-7">
      {/* Desktop */}
      <div className="mx-auto w-[100%] sm:max-w-[90%]">
        <div className="hidden sm:block">
          <Link
            href="/#agenda"
            className="flex mx-auto rounded-3xl overflow-hidden"
          >
            <Image
              src={BannerDesktop}
              alt="Banner"
              title="Banner"
              width={1340}
              height={675}
              loading="eager"
              className="mx-auto w-full"
            />
          </Link>
        </div>

        {/* Mobile */}
        <div className="block items-center sm:hidden mx-auto">
          <Link href="/#agenda">
            <Image
              src={BannerMobile}
              alt="Banner"
              title="Banner"
              width={424}
              height={204}
              loading="eager"
              className="mx-auto w-full"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
