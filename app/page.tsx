import Image from "next/image";
import { Clock, Phone, Mail, Star, Sparkles, Shirt, Award } from "lucide-react";

export default function Home() {
  const brands = [
    {
      name: "Carhartt",
      src: "https://johnstownclothing.com/images/CARHARTT-1.jpg",
    },
    {
      name: "Wrangler",
      src: "https://johnstownclothing.com/images/WRANGLER.jpg",
    },
    { name: "Danner", src: "https://johnstownclothing.com/images/DANNER.jpg" },
    { name: "Ariat", src: "https://johnstownclothing.com/images/ARIAT.jpg" },
    {
      name: "Muck Boots",
      src: "https://johnstownclothing.com/images/MUCK-BOOTS.jpg",
    },
    { name: "Xero", src: "https://johnstownclothing.com/images/XERO.jpg" },
  ];

  const services = [
    {
      icon: <Shirt className="w-6 h-6" />,
      title: "Embroidery",
      description:
        "Custom embroidery from single items to bulk orders. All designs created in-house with no minimum orders!",
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Applique",
      description:
        "Perfect for children's garments, team spirit-wear, or logos. Including trendy reverse applique for unique looks.",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Corporate Logo-Wear",
      description:
        "Professional doesn't mean boring! Hundreds of styles and colors with metallic threads, neons, and bling options.",
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Team Spirit-Wear",
      description:
        "Uniforms, letter jackets, warm-up wear with metallic threads, crystals, and glitter vinyl options.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-red-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Image
                src="https://johnstownclothing.com/images/JCE-logo.png"
                alt="Johnstown Clothing Exchange"
                width={200}
                height={80}
                priority
                className="h-16 w-auto"
              />
            </div>
            <nav className="hidden md:flex space-x-8">
              <a
                href="#services"
                className="text-gray-700 hover:text-red-600 font-medium transition-colors"
              >
                Services
              </a>
              <a
                href="#brands"
                className="text-gray-700 hover:text-red-600 font-medium transition-colors"
              >
                Brands
              </a>
              <a
                href="#contact"
                className="text-gray-700 hover:text-red-600 font-medium transition-colors"
              >
                Contact
              </a>
              <a
                href="catalog.html"
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Browse Catalog
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-red-800 to-red-900 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Quality Clothing &{" "}
              <span className="text-red-200">Custom Services</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-red-100 max-w-3xl mx-auto">
              Your trusted local source for premium workwear, custom embroidery,
              and personalized apparel solutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="catalog.html"
                className="bg-white text-red-900 px-8 py-4 rounded-lg font-semibold hover:bg-red-50 transition-colors inline-flex items-center justify-center"
              >
                Shop Now
              </a>
              <a
                href="#contact"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-red-900 transition-colors inline-flex items-center justify-center"
              >
                Get Custom Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Store Hours */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white text-center">
            <div className="flex items-center justify-center mb-4">
              <Clock className="w-8 h-8 mr-3" />
              <h2 className="text-3xl font-bold">Store Hours</h2>
            </div>
            <p className="text-xl mb-2">Monday - Friday: 10 AM - 4 PM</p>
            <p className="text-red-200">...or by appointment</p>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section id="brands" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
            Trusted Brands We Carry
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            Premium quality from industry leaders
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {brands.map((brand, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow group"
              >
                <Image
                  src={brand.src}
                  alt={brand.name}
                  width={200}
                  height={200}
                  className="w-full h-32 object-contain group-hover:scale-105 transition-transform"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            Professional customization and personalization
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-red-50 to-rose-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="bg-red-600 text-white w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>

          {/* Additional Services */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3 flex items-center text-gray-400">
                <Sparkles className="w-5 h-5 mr-2 text-yellow-500" />
                Bling & Crystals
              </h3>
              <p className="text-gray-600 mb-4">
                Korean crystals, rhinestuds, Swarovski crystals, and safe "baby
                bling" options with metallic or holographic vinyl.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3 text-gray-400">
                Screen Printing
              </h3>
              <p className="text-gray-600 mb-4">
                Perfect for orders of 24+ items with multiple color options and
                professional results.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3 text-gray-400">
                Vinyl Services
              </h3>
              <p className="text-gray-600 mb-4">
                Apparel vinyl, wall quotes, business signage with glitter,
                metallic, and printed finishes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Roosevelt Section */}
      <section className="py-20 bg-gradient-to-r from-red-700 to-red-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Image
            src="https://johnstownclothing.com/images/rhs_logo.png"
            alt="Roosevelt High School"
            width={200}
            height={144}
            className="mx-auto mb-8"
          />
          <h2 className="text-3xl font-bold mb-6">Roosevelt Rough Riders</h2>
          <p className="text-xl mb-4 max-w-3xl mx-auto">
            Show your school spirit! We offer letter jackets, hats, pants,
            t-shirts, and custom items to support our local Roosevelt
            RoughRiders.
          </p>
          <p className="text-red-200">
            Contact us for custom Roosevelt merchandise!
          </p>
        </div>
      </section>

      {/* Shop Photo */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">
            Visit Our Store
          </h2>
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="https://johnstownclothing.com/images/SHOP-PHOTO-1024x731.jpg"
              alt="Johnstown Clothing Store Interior"
              width={1024}
              height={731}
              className="w-full h-96 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            Ready to start your custom project?
          </p>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8">
              <Mail className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Email Us</h3>
              <a
                href="mailto:office@johnstownclothing.com"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                office@johnstownclothing.com
              </a>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8">
              <Phone className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Call Us</h3>
              <a
                href="tel:+19705874502"
                className="text-green-600 hover:text-green-700 font-medium text-xl"
              >
                970.587.4502
              </a>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-8">
              <div className="flex justify-center space-x-4 mb-4">
                <a
                  href="https://www.facebook.com/johnstownclothing/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="https://johnstownclothing.com/images/Facebook.png"
                    alt="Facebook"
                    width={50}
                    height={50}
                    className="hover:scale-110 transition-transform"
                  />
                </a>
                <a
                  href="https://www.instagram.com/johnstown_clothing/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="https://johnstownclothing.com/images/Instagram.png"
                    alt="Instagram"
                    width={50}
                    height={50}
                    className="hover:scale-110 transition-transform"
                  />
                </a>
              </div>
              <h3 className="text-xl font-semibold">Follow Us</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Image
            src="https://johnstownclothing.com/images/JCE-logo.png"
            alt="Johnstown Clothing Exchange"
            width={200}
            height={80}
            className="mx-auto mb-6 h-16 w-auto opacity-80"
          />
          <p className="text-gray-400 mb-4">
            Quality clothing and custom services since [year]
          </p>
          <div className="flex justify-center space-x-6 text-sm">
            <a
              href="#services"
              className="hover:text-red-400 transition-colors"
            >
              Services
            </a>
            <a href="#brands" className="hover:text-red-400 transition-colors">
              Brands
            </a>
            <a
              href="catalog.html"
              className="hover:text-red-400 transition-colors"
            >
              Catalog
            </a>
            <a href="#contact" className="hover:text-red-400 transition-colors">
              Contact
            </a>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-gray-500 text-sm">
            © 2024 Johnstown Clothing Exchange. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
