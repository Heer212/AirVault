import { useState } from "react";
import { Menu , X ,Search , ShoppingCart , UserRound , Phone ,} from 'lucide-react';
import logo from '../../assets/images/logo.png';

function Header(){
    const [isMenuOpen,setIsMenuOpen]=useState(false);
    
    const navLinks =[
        { name:'Home',href:'/' },
        { name:'Products', href:'/products' },
        { name:'About Us', href:'/about' },
        { name:'Contact' ,href:'/contact' },
    ]

    return(
        <header className="sticky top-0 z-50 bg-white shadow-sm">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-3 py-2">
                {/* Logo  */}
                <a href="/" className="flex shrink-0 items-center">
                    <img
                        src={logo}
                        alt="AirVault"
                        className="h-18 w-auto object-contain"
                    />
                </a>

                {/* Desktop navigation */}
                <nav className="hidden items-center gap-8 md:flex">
                {navLinks.map((link) => (
                    <a
                    key={link.name}
                    href={link.href}
                    className="text-sm font-medium text-gray-700 transition hover:text-[#F28C28]"
                    >
                    {link.name}
                    </a>
                ))}
                </nav>

                {/* Desktop action  */}
                <div className="hidden items-center gap-5 md:flex">
                    <button aria-label="Search" className="text-gray-700 hover:text-[#F28C28]">
                        <Search size={20} />
                    </button>

                    <button aria-label="Account" className="text-gray-700 hover:text-[#F28C28]">
                        <UserRound size={20} />
                    </button>

                    <button aria-label="Shopping cart" className="text-gray-700 hover:text-[#F28C28]">
                        <ShoppingCart size={20} />
                    </button>
                </div>

                {/* Mobile menu button */}
                <button className="md:hidden text-[#142C45]"
                onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle navigation menu"
                aria-expanded={isMenuOpen}>
                {isMenuOpen ? <X size={25} /> : <Menu size={25} />}
                </button>
            </div>

            {/* Mobile navigation */}
            {isMenuOpen && (
                <nav className="border-t border-gray-100 bg-white px-4 py-4 md:hidden">
                {navLinks.map((link) => (
                    <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-3 text-sm font-medium text-gray-700 hover:text-[#F28C28]"
                    >
                    {link.name}
                    </a>
                ))}
                </nav>
            )}

            {/* Contact strip */}
            <div className="flex items-center justify-between bg-[#142C45] px-4 py-2 text-white">
                <p className="text-xs">
                Your Trusted HVAC & Refrigeration Parts Supplier
                </p>

                <a
                href="tel:+61000000000"
                className="flex items-center gap-2 text-xs font-semibold text-[#F28C28]"
                >
                <Phone size={14} />
                Call Us
                </a>
            </div>
        </header>
    )
}
export default Header