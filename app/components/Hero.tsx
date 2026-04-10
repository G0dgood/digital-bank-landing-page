import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-neutral-very-light-gray lg:bg-white">
      <div className="container mx-auto px-6 lg:flex lg:items-center lg:px-0 relative">
        {/* Mobile Background Image (Visible on mobile only) */}
        <div className="relative -mx-6 h-[20rem] sm:h-[30rem] lg:hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/bg-intro-mobile.svg"
              alt="Background"
              fill
              sizes="100vw"
              className="object-cover object-bottom"
              priority
            />
          </div>
          <div className="absolute inset-0 z-10 flex items-center justify-center">
            <Image
              src="/images/image-mockups.png"
              alt="Mobile phones mockup"
              width={450}
              height={450}
              className="relative -top-16 translate-y-0 transform"
              priority
            />
          </div>
        </div>

        {/* Content Section */}
        <div className="z-20 pb-20 pt-10 text-center lg:text-left flex-1 lg:max-w-[450px] lg:py-40 lg:ml-32">
          <h1 className="mb-6 text-4xl leading-tight lg:text-5xl">
            Next generation <br className="hidden lg:block" />
            digital banking
          </h1>
          <p className="mb-8 text-neutral-grayish-blue">
            Take your financial life online. Your Digitalbank account will be a one-stop-shop
            for spending, saving, budgeting, investing, and much more.
          </p>
          <button className="btn-gradient mx-auto lg:mx-0">Request Invite</button>
        </div>

        {/* Space for desktop mockups */}
        <div className="hidden lg:block lg:w-[600px] lg:h-[700px]"></div>
      </div>

      {/* Desktop Image Section (Moved out of container for overflow bleed) */}
      <div className="hidden lg:block absolute top-0 right-0 w-1/2 h-full z-10 pointer-events-none">
        {/* Background SVG - Positioned to bleed off-screen */}
        <div className="absolute -right-80 -top-64 h-[1100px] w-[1400px]">
          <Image
            src="/images/bg-intro-desktop.svg"
            alt="Desktop background"
            fill
            sizes="1400px"
            className="object-contain object-left-bottom"
            priority
          />
        </div>
        {/* Mockups - Large and overflowing */}
        <div className="absolute -right-32 -top-16 h-[950px] w-[850px]">
          <Image
            src="/images/image-mockups.png"
            alt="Mobile phones mockup"
            fill
            sizes="850px"
            className="object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}
