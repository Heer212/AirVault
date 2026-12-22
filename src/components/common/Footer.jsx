
import logo from '../../assets/images/logo.png';
import { MapPin, Phone, Mail } from 'lucide-react';

function Footer() {
    const quickLinks = [
        { name: 'Home', href: '/' },
        { name: 'Products', href: '/products' },
        { name: 'About Us', href: '/about' },
        { name: 'Contact Us', href: '/contact' },
    ];

    const productLinks = [
        'Compressors',
        'Fan Motors',
        'Run Capacitors',
        'Air Filters',
        'Refrigeration Brassware',
    ];

    return (
        <footer className="border-t border-gray-200 bg-white text-[#142C45]">

            {/* Main Footer */}
            <div className="mx-auto max-w-7xl px-6 py-14">

                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Brand */}
                    <div>
                        <img
                            src={logo}
                            alt="AirVault"
                            className="mb-5 h-16 w-auto object-contain"
                        />

                        <p className="max-w-xs text-sm leading-7 text-[#263F59]">
                            Your trusted destination for residential,
                            commercial and industrial HVAC and refrigeration
                            spare parts.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-5 text-lg font-bold text-[#142C45]">
                            Quick Links
                        </h3>

                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-[#263F59] transition-colors duration-200 hover:text-[#F28C28]"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Products */}
                    <div>
                        <h3 className="mb-5 text-lg font-bold text-[#142C45]">
                            Our Products
                        </h3>

                        <ul className="space-y-3">
                            {productLinks.map((product) => (
                                <li key={product}>
                                    <a
                                        href="/products"
                                        className="text-sm text-[#263F59] transition-colors duration-200 hover:text-[#F28C28]"
                                    >
                                        {product}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="mb-5 text-lg font-bold text-[#142C45]">
                            Contact Us
                        </h3>

                        <ul className="space-y-4">

                            <li className="flex items-start gap-3">
                                <MapPin
                                    className="mt-1 shrink-0 text-[#F28C28]"
                                    size={18}
                                />
                                <span className="text-sm leading-6 text-[#263F59]">
                                    Guildford, NSW 2161,
                                    Australia
                                </span>
                            </li>

                            <li className="flex items-center gap-3">
                                <Phone
                                    className="shrink-0 text-[#F28C28]"
                                    size={18}
                                />
                                <span className="text-sm text-[#263F59]">
                                    Contact
                                </span>
                            </li>

                            <li className="flex items-center gap-3">
                                <Mail
                                    className="shrink-0 text-[#F28C28]"
                                    size={18}
                                />
                                <span className="text-sm text-[#263F59]">
                                    Email
                                </span>
                            </li>

                        </ul>
                    </div>

                </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-[#FDE6CC] bg-[#FFF7ED]">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-5 text-center sm:flex-row sm:text-left">

                    <p className="text-xs text-[#142C45]">
                        © {new Date().getFullYear()} Advanced Air Parts Pty Ltd.
                        All rights reserved.
                    </p>

                    <div className="flex gap-6">
                        <a
                            href="/privacy"
                            className="text-xs text-[#142C45] transition-colors hover:text-[#F28C28]"
                        >
                            Privacy Policy
                        </a>

                        <a
                            href="/terms"
                            className="text-xs text-[#142C45] transition-colors hover:text-[#F28C28]"
                        >
                            Terms & Conditions
                        </a>
                    </div>

                </div>
            </div>

        </footer>
    );
}

export default Footer;
