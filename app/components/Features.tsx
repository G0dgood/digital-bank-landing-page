import Image from "next/image";

const features = [
  {
    title: "Online Banking",
    description: "Our modern web and mobile applications allow you to keep track of your finances wherever you are in the world.",
    icon: "/images/icon-online.svg",
  },
  {
    title: "Simple Budgeting",
    description: "See exactly where your money goes each month. Receive notifications when you’re close to hitting your limits.",
    icon: "/images/icon-budgeting.svg",
  },
  {
    title: "Fast Onboarding",
    description: "We don’t do branches. Open your account in minutes online and start taking control of your finances right away.",
    icon: "/images/icon-onboarding.svg",
  },
  {
    title: "Open API",
    description: "Manage your savings, investments, pension, and much more from one account. Tracking your money has never been easier.",
    icon: "/images/icon-api.svg",
  },
];

export default function Features() {
  return (
    <section className="bg-neutral-light-grayish-blue py-20 lg:py-32">
      <div className="container mx-auto px-6 lg:px-32">
        <div className="mb-14 text-center lg:mb-20 lg:text-left">
          <h2 className="mb-6 text-3xl lg:text-4xl">Why choose Digitalbank?</h2>
          <p className="max-w-2xl text-neutral-grayish-blue">
            We leverage Open Banking to turn your bank account into your financial hub.
            Control your finances like never before.
          </p>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center lg:text-left">
              <div className="mb-6 flex justify-center lg:justify-start">
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  width={72}
                  height={72}
                />
              </div>
              <h3 className="mb-6 text-xl text-primary-dark-blue lg:text-2xl">
                {feature.title}
              </h3>
              <p className="text-base text-neutral-grayish-blue">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
