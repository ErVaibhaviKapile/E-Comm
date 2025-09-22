import React from "react";

const Footer = () => {
  return (
    <footer className="bg-sky-200 text-gray-800 mt-2">
      <div className="max-w-7xl mx-auto px-10 py-25">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Logo + About */}
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-8 h-8 bg-sky-500 rounded-full flex items-center justify-center text-white font-bold mr-2">
                ◉
              </div>
              <h2 className="text-xl font-bold">E-Comm</h2>
            </div>
            <p className="text-xs leading-relaxed text-justify">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s.
            </p>
          </div>

          {/* Follow Us */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Follow Us</h2>
            <p className="text-xs mb-4 text-justify">
              Since the 1500s, when an unknown printer took a galley of type and
              scrambled.
            </p>
            <div className="flex space-x-8">
              <a href="https://www.facebook.com" className="text-sky-600 hover:text-sky-800">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="https://www.x.com" className="text-sky-600 hover:text-sky-800">
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Contact Us</h2>
            <p className="text-md text-justify">
              E-Comm, 4578 Marmora Road,
              <br />
              Glasgow D04 89GR
            </p>
          </div>
        </div>

        {/* Bottom links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-semibold mb-3">Information</h3>
            <ul className="space-y-0.5 text-md">
              <li className="hover:text-blue-600"><a href="#">About Us</a></li>
              <li className="hover:text-blue-600"><a href="#">Information</a></li>
             <li className="hover:text-blue-600"><a href="#">Privacy Policy</a></li>
              <li className="hover:text-blue-600"><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Service</h3>
            <ul className="space-y-0.5 text-md">
              <li className="hover:text-blue-600"><a href="#">About Us</a></li>
              <li className="hover:text-blue-600"><a href="#">Information</a></li>
              <li className="hover:text-blue-600"><a href="#">Privacy Policy</a></li>
              <li className="hover:text-blue-600"><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">My Account</h3>
            <ul className="space-y-0.5 text-md">
              <li className="hover:text-blue-600"><a href="#">About Us</a></li>
              <li className="hover:text-blue-600"><a href="#">Information</a></li>
             <li className="hover:text-blue-600"><a href="#">Privacy Policy</a></li>
             <li className="hover:text-blue-600"><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Our Offers</h3>
            <ul className="space-y-0.5 text-md">
             <li className="hover:text-blue-600"><a href="#">About Us</a></li>
             <li className="hover:text-blue-600"><a href="#">Information</a></li>
              <li className="hover:text-blue-600"><a href="#">Privacy Policy</a></li>
             <li className="hover:text-blue-600"><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>
        </div>
       <hr className="border-white" />

        {/* Divider */}
        <div className="border-t border-gray-300 pt-6 flex flex-col md:flex-row items-center justify-between">
          <p className="text-xs text-gray-600 mb-4 md:mb-0">
            © 2018 Ecommerce theme by www.bisenbaev.com
          </p>
      <div className="flex space-x-4">
  <a
    href="https://www.westernunion.com/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img src="/Western_Union.png" alt="Western Union" className="h-6 hover:text-blue-600" />
  </a>

  <a
    href="https://www.mastercard.com/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img src="/Mastercard.png" alt="Mastercard" className="h-6 hover:text-blue-600" />
  </a>

  <a
    href="https://www.paypal.com/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img src="/Paypal.png" alt="PayPal" className="h-6 hover:text-blue-600" />
  </a>

  <a
    href="https://www.visa.com/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img src="/visa.png" alt="Visa" className="h-6 hover:text-blue-600" />
  </a>
</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
