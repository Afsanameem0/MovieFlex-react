import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
        
        {/* Left Column: Brand + Contact Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-white">🎥 MovieFlex</span>
            {/* If you have a logo in assets: */}
            {/* <img src={yourLogo} alt="MovieFlex" className="h-8" /> */}
          </div>
          
          <p className="text-sm leading-relaxed">
            Your ultimate destination for movies, series, and entertainment.
          </p>

          <div className="text-sm space-y-2">
            <p>MovieFlex HQ</p>
            <p>Kafrul, Dhaka Division</p>
            <p>Bangladesh</p>
            
            <div className="mt-4">
              <p className="font-medium text-white">Email</p>
              <a href="mailto:support@movieflex.com" className="hover:text-white transition">
                support@movieflex.com
              </a>
            </div>
            
            <div>
              <p className="font-medium text-white">Phone (optional)</p>
              <p>+880 1XXX-XXXXXX</p> {/* Add real number if you have one */}
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4 uppercase tracking-wide text-sm">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/pricing" className="hover:text-white transition">Pricing</a></li>
            <li><a href="/about" className="hover:text-white transition">About Us</a></li>
            <li><a href="/contact" className="hover:text-white transition">Contact Us</a></li>
            <li><a href="/faq" className="hover:text-white transition">FAQ</a></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-white font-semibold mb-4 uppercase tracking-wide text-sm">Social</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="https://facebook.com/movieflex" className="hover:text-white transition">Facebook</a></li>
            <li><a href="https://instagram.com/movieflex" className="hover:text-white transition">Instagram</a></li>
            <li><a href="https://linkedin.com/company/movieflex" className="hover:text-white transition">LinkedIn</a></li>
            <li><a href="https://twitter.com/movieflex" className="hover:text-white transition">Twitter</a></li>
            <li><a href="https://youtube.com/@movieflex" className="hover:text-white transition">YouTube</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-white font-semibold mb-4 uppercase tracking-wide text-sm">Legal</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/terms" className="hover:text-white transition">Terms of Service</a></li>
            <li><a href="/privacy" className="hover:text-white transition">Privacy Policy</a></li>
            <li><a href="/cookie" className="hover:text-white transition">Cookie Policy</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-gray-800 text-center text-sm">
        <p>© {new Date().getFullYear()} MovieFlex. All rights reserved.</p>
        <p className="mt-1 text-gray-500">
          Made with ❤️ for movie lovers in Dhaka, Bangladesh
        </p>
      </div>
    </footer>
  );
};

export default Footer;