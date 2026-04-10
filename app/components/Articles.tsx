import Image from "next/image";
import Link from "next/link";

const articles = [
  {
    author: "By Claire Robinson",
    title: "Receive money in any currency with no fees",
    excerpt: "The world is getting smaller and we’re becoming more mobile. So why should you be forced to only receive money in a single …",
    image: "/images/image-currency.jpg",
    href: "#",
  },
  {
    author: "By Wilson Hutton",
    title: "Treat yourself without worrying about money",
    excerpt: "Our team has been working hard to make sure our users can enjoy a nice dinner out without pausing to check their balances …",
    image: "/images/image-restaurant.jpg",
    href: "#",
  },
  {
    author: "By Wilson Hutton",
    title: "Take your Digitalbank card everywhere you go",
    excerpt: "We want you to enjoy your travels. This is why we don’t charge any fees on purchases while you’re abroad. We’ll even show you …",
    image: "/images/image-plane.jpg",
    href: "#",
  },
  {
    author: "By Claire Robinson",
    title: "Our invite-only Beta accounts are now live!",
    excerpt: "After a lot of hard work by the whole team, we’re excited to launch our closed beta. It’s been a long journey, but we’re nearly there …",
    image: "/images/image-confetti.jpg",
    href: "#",
  },
];

export default function Articles() {
  return (
    <section className="bg-neutral-very-light-gray py-20 lg:py-32">
      <div className="container mx-auto px-6 lg:px-32">
        <h2 className="mb-10 text-center text-3xl lg:mb-14 lg:text-left lg:text-4xl">
          Latest Articles
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((article) => (
            <article
              key={article.title}
              className="group overflow-hidden rounded-lg bg-white transition-transform hover:-translate-y-2"
            >
              <Link href={article.href}>
                <div className="relative h-48 w-full">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="px-6 py-8">
                  <span className="mb-3 block text-xs text-neutral-grayish-blue">
                    {article.author}
                  </span>
                  <h3 className="mb-3 text-lg leading-snug text-primary-dark-blue transition-colors group-hover:text-primary-lime-green">
                    {article.title}
                  </h3>
                  <p className="text-sm text-neutral-grayish-blue">
                    {article.excerpt}
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
