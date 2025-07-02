import Image from "next/image";
import Link from "next/link";
import purpleLogo from "../../public/logos/Logo Files-05.png";
import { FiMail, FiPhoneCall, FiSend } from "react-icons/fi";
import {
  FaTiktok,
  FaInstagram,
  FaTwitter,
  FaFacebookSquare,
} from "react-icons/fa";

import { Raleway } from "next/font/google";
const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
});

export default function Footer() {
  return (
    <footer
      className={`relative bg-black text-white px-6 md:px-12 lg:px-14 xl:px-24 pt-12 md:pt-16 lg:pt-20 xl:pt-24 pb-9 ${raleway.className}`}
    >
      <main className="grid grid-cols-1 sm:grid-cols-2 lg:gap-0 lg:flex flex-row justify-between mb-12 sm:mb-16 gap-10">
        {/* Column 1 */}
        <div>
          <h3 className="text-sm sm:text-base mb-4 sm:mb-6 md:mb-8">Niches</h3>
          <div className="flex flex-col gap-4 md:gap-6 text-[#bdc0c3]">
            <p className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
              <Link href="#">Science & Technology</Link>
            </p>
            <p className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
              <Link href="#">Fitness</Link>
            </p>
            <p className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
              <Link href="#">Crypto</Link>
            </p>
            <p className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
              <Link href="#">Finance</Link>
            </p>
            <p className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
              <Link href="#">Music & Dance</Link>
            </p>
            <p className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
              <Link href="#">Beauty</Link>
            </p>
            <p className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
              <Link href="#">Travel</Link>
            </p>
            <p className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
              <Link href="#">Sports</Link>
            </p>
            <p className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
              <Link href="#">Cooking</Link>
            </p>
            <p className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
              <Link href="#">Business</Link>
            </p>
          </div>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="text-sm sm:text-base mb-4 sm:mb-6 md:mb-8">
            Resources
          </h3>
          <div className="flex flex-col gap-4 md:gap-6 text-[#bdc0c3]">
            <p className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
              <Link href="/about">About Us</Link>
            </p>
            <p className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
              <Link href="/#faq">Asked Questions</Link>
            </p>
            <p className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
              <Link href="/influencers">Our Influencers</Link>
            </p>
            <p className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
              <Link href="/careers">Careers</Link>
            </p>
          </div>
        </div>

        {/* Column 3 */}
        <div>
          <h3 className="text-sm sm:text-base mb-4 sm:mb-6 md:mb-8">Support</h3>
          <div className="flex flex-col gap-4 md:gap-6 text-[#bdc0c3]">
            <p className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
              <Link href="#">Contact Us</Link>
            </p>
            <p className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
              <Link href="/#how-it-works">How it Works</Link>
            </p>
            <p className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
              <Link href="/services">Our Services</Link>
            </p>
            <p className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
              <Link href="/terms-and-conditions">Terms & Conditions</Link>
            </p>
            <p className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
              <Link href="/privacy-policy">Privacy Policy</Link>
            </p>
          </div>
        </div>

        {/* Column 4 */}
        <div>
          <h3 className="text-sm sm:text-base mb-4 sm:mb-6 md:mb-8">
            Get In Touch
          </h3>
          <div className="flex flex-col gap-4 md:gap-6 text-[#bdc0c3]">
            <Link href="#" className="flex gap-2 items-center">
              <FiSend className="text-primary text-[16px]" />
              <span className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
                Jl Cempaka Wangi No 22 Jakarta - Indonesia
              </span>
            </Link>
            <Link href="#" className="flex gap-2 items-center">
              <FiMail className="text-primary text-[16px]" />
              <span className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
                support@yourmail.tld
              </span>
            </Link>
            <Link href="#" className="flex gap-2 items-center">
              <FiPhoneCall className="text-primary text-[16px]" />
              <span className="text-[13px] sm:text-sm md:text-[15px] hover:text-gray-200 transition-colors">
                +6221.2002.2012
              </span>
            </Link>
          </div>
        </div>
      </main>

      <hr className="bg-gray-500 h-[1px] border-0" />

      <sub className="flex flex-col sm:flex-row justify-between items-center mt-4">
        <p className="text-[11.5px] sm:text-xs md:text-[13px] text-nowrap">
          Copyright &copy; {new Date().getFullYear()} Influencer Haven
        </p>

        <div className="flex gap-4 items-center mt-4 sm:mt-0">
          <Link href="#">
            <FaTiktok className="text-primary text-[18px]" />
          </Link>
          <Link href="#">
            <FaInstagram className="text-primary text-[18px]" />
          </Link>
          <Link href="#">
            <FaFacebookSquare className="text-primary text-[18px]" />
          </Link>
          <Link href="#">
            <FaTwitter className="text-primary text-[18px]" />
          </Link>
        </div>
      </sub>
    </footer>
  );
}
