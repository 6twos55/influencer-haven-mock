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

export default function Footer() {
  return (
    <footer className="bg-black text-white px-6 py-12 md:px-12 md:py-16 lg:px-14 lg:py-20 xl:px-20 xl:py-24">
      <main className="flex flex-col lg:flex-row lg:justify-between gap-14 lg:gap-20 xl:gap-10 mb-12 md:mb-16">
        {/* Left */}
        <section className="flex flex-col gap-5 sm:gap-8 lg:w-[30%]">
          <Link href="/">
            <Image
              src={purpleLogo}
              alt="IH Logo"
              quality={100}
              className="object-contain w-[50px] md:w-[60px]"
            />
          </Link>
          <p className="text-sm md:text-[15px] font-bold text-gray-400">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
            tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
          </p>
        </section>

        {/* Right */}
        <section className="flex flex-col sm:flex-row gap-10 sm:gap-16 md:gap-14 lg:gap-[70px] xl:gap-20">
          {/* Column 1 */}
          <div>
            <h3 className="text-[17px] md:text-lg mb-6 md:mb-8 font-bold">Resources</h3>
            <div className="flex flex-col gap-4 md:gap-6 text-gray-400">
              <p className="text-sm md:text-[15px]">
                <Link href="#">About Us</Link>
              </p>
              <p className="text-sm md:text-[15px]">
                <Link href="#">Asked Questions</Link>
              </p>
              <p className="text-sm md:text-[15px]">
                <Link href="#">Our Influencers</Link>
              </p>
              <p className="text-sm md:text-[15px]">
                <Link href="#">Careers</Link>
              </p>
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-[17px] md:text-lg mb-6 md:mb-8 font-bold">Support</h3>
            <div className="flex flex-col gap-4 md:gap-6 text-gray-400">
              <p className="text-sm md:text-[15px]">
                <Link href="#">Contact Us</Link>
              </p>
              <p className="text-sm md:text-[15px]">
                <Link href="#">How it Works</Link>
              </p>
              <p className="text-sm md:text-[15px]">
                <Link href="#">Our Services</Link>
              </p>
              <p className="text-sm md:text-[15px]">
                <Link href="#">Terms & Conditions</Link>
              </p>
            </div>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-[17px] md:text-lg mb-6 md:mb-8 font-bold">Get In Touch</h3>
            <div className="flex flex-col gap-4 md:gap-6 text-gray-400">
              <Link href="#" className="flex gap-2 items-center">
                <FiSend className="text-[#DA95FF] text-[16px]" />
                <span className="text-sm md:text-[15px]">
                  Jl Cempaka Wangi No 22 Jakarta - Indonesia
                </span>
              </Link>
              <Link href="#" className="flex gap-2 items-center">
                <FiMail className="text-[#DA95FF] text-[16px]" />
                <span className="text-sm md:text-[15px]">
                  support@yourmail.tld
                </span>
              </Link>
              <Link href="#" className="flex gap-2 items-center">
                <FiPhoneCall className="text-[#DA95FF] text-[16px]" />
                <span className="text-sm md:text-[15px]">+6221.2002.2012</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <hr className="bg-gray-400 h-[1px] border-0" />

      <sub className="flex flex-col sm:flex-row justify-between items-center mt-4">
        <p>Copyright &copy; 2024 Influencer Haven</p>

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
