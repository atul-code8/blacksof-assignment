import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  const footerLinks = {
    company: [
      { name: "Operational Excellence", href: "#" },
      { name: "A Day in a Building", href: "#" },
      { name: "Smart Alerts", href: "#" },
      { name: "Analytics & Reporting", href: "#" },
      { name: "About Us", href: "#" },
      { name: "Resources", href: "#" },
      { name: "Admin Portal", href: "/admin" },
    ],
    solutions: [
      { name: "Full-stack BMS", href: "#" },
      { name: "Chiller Plant Optimization", href: "#" },
    ],
    social: [
      { name: "YouTube", href: "#", icon: "youtube" },
      { name: "LinkedIn", href: "#", icon: "linkedin" },
      { name: "X.com", href: "#", icon: "x" },
      { name: "Instagram", href: "#", icon: "instagram" },
    ],
  };

  return (
    <footer className="bg-[#F8F9FA] pt-24 pb-12 rounded-t-[60px] mt-20">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="relative w-auto h-12 block mb-6 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-md"
              aria-label="DeJoule Home"
            >
              <Image
                src="/images/DejouleLogo 1.png"
                alt="DeJoule Logo"
                fill
                className="object-contain object-left"
              />
            </Link>
          </div>

          <nav aria-label="Company links">
            <h4 className="text-primary text-base font-medium tracking-wide uppercase mb-6">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-gray hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded-sm px-1 -ml-1 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Solutions links">
            <h4 className="text-primary text-base font-medium tracking-wide uppercase mb-6">
              Solutions
            </h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-gray hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded-sm px-1 -ml-1 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Social media links">
            <h4 className="text-primary text-base font-medium tracking-wide uppercase mb-6">
              Social
            </h4>
            <ul className="space-y-3">
              {footerLinks.social.map((link) => (
                <li key={link.name} className="flex items-center gap-2">
                  <span className="w-4 h-4 text-gray" aria-hidden="true">
                    {/* Placeholder for icons */}
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-full h-full"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        fill="currentColor"
                        opacity="0.2"
                      />
                    </svg>
                  </span>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-gray hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded-sm px-1 -ml-1 inline-block"
                    aria-label={`Visit our ${link.name} page`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="pt-12 border-t border-gray/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray font-normal">
            © 2025. All Rights Reserved
          </p>
          <div className="flex gap-8">
            <Link
              href="#"
              className="text-xs text-gray font-normal hover:text-dark transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded-sm"
            >
              Terms and Conditions
            </Link>
            <Link
              href="#"
              className="text-xs text-gray font-normal hover:text-dark transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded-sm"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
