
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Heart,
} from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Contact Us", path: "/contact" },
  ];

  const customerLinks = [
    { name: "My Account", path: "/profile" },
    { name: "My Orders", path: "/orders" },
    { name: "Wishlist", path: "/wishlist" },
    { name: "Shopping Cart", path: "/cart" },
  ];

  const vendorLinks = [
    { name: "Vendor Registration", path: "/vendor/register" },
    { name: "Vendor Login", path: "/vendor/login" },
  ];

  // const socialLinks = [
  //   { icon: Facebook, href: "#", label: "Facebook" },
  //   { icon: Instagram, href: "#", label: "Instagram" },
  //   { icon: Twitter, href: "#", label: "Twitter" },
  //   { icon: Youtube, href: "#", label: "YouTube" },
  // ];

  return (
    <footer className="bg-[#1d0f18] text-[#96ACB7]">

      {/* Newsletter Section */}
      <div className="border-b border-[#b51898]/20 bg-[#341d2d]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">

          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Stay Updated with{" "}
              <span className="text-[#b51898]">ShopLytics</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base">
              Subscribe to get updates about new products and exclusive offers.
            </p>
          </div>

          <div className="flex w-full max-w-md items-center gap-2 rounded-xl border border-[#b51898]/30 bg-[#1d0f18] p-2">
            <input
              type="email"
              placeholder="Enter your email address"
              className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-[#96ACB7]/60"
            />

            <button
              type="button"
              className="flex shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-[#b51898] px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-[#96127d]"
            >
              Subscribe
              <ArrowRight size={17} />
            </button>
          </div>

        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-6 py-14">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">

          {/* Brand Section */}
          <div className="lg:col-span-2">

            <Link href="/" className="inline-flex cursor-pointer items-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#b51898] text-xl font-bold text-white shadow-lg shadow-[#b51898]/20">
                S
              </div>

              <h2 className="text-2xl font-bold tracking-wide text-white">
                Shop<span className="text-[#b51898]">Lytics</span>
              </h2>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#96ACB7]">
              Discover a smarter shopping experience with ShopLytics.
              Explore quality products, enjoy seamless shopping, and
              experience convenience at every step.
            </p>

            {/* Social Media */}
            {/* <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;

                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#b51898]/30 bg-[#341d2d] text-[#96ACB7] transition-all duration-300 hover:border-[#b51898] hover:bg-[#b51898] hover:text-white"
                  >
                    <Icon size={19} />
                  </a>
                );
              })}
            </div> */}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    className="cursor-pointer text-sm transition-colors hover:text-[#e85acb]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Customer
            </h3>

            <ul className="space-y-4">
              {customerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    className="cursor-pointer text-sm transition-colors hover:text-[#e85acb]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Vendor Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              For Vendors
            </h3>

            <ul className="space-y-4">
              {vendorLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    className="cursor-pointer text-sm transition-colors hover:text-[#e85acb]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-sm leading-6">
              Grow your business and reach more customers with ShopLytics.
            </p>
          </div>

        </div>

        {/* Contact Information */}
        <div className="mt-12 grid grid-cols-1 gap-5 border-t border-[#b51898]/20 pt-8 sm:grid-cols-3">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#b51898]/15 text-[#e85acb]">
              <Mail size={19} />
            </div>
            <div>
              <p className="text-xs text-[#96ACB7]/70">Email Us</p>
              <p className="text-sm text-white">support@shoplytics.com</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#b51898]/15 text-[#e85acb]">
              <Phone size={19} />
            </div>
            <div>
              <p className="text-xs text-[#96ACB7]/70">Call Us</p>
              <p className="text-sm text-white">Customer Support</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#b51898]/15 text-[#e85acb]">
              <MapPin size={19} />
            </div>
            <div>
              <p className="text-xs text-[#96ACB7]/70">Our Platform</p>
              <p className="text-sm text-white">Shop Anytime, Anywhere</p>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-[#b51898]/20 bg-[#160b12]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-5 text-center sm:flex-row sm:text-left">

          <p className="text-sm">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-white">ShopLytics</span>.
            All rights reserved.
          </p>

          <p className="flex items-center gap-1 text-sm">
            Made with
            <Heart size={15} className="fill-[#b51898] text-[#b51898]" />
            for a better shopping experience.
          </p>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
