import Link from "next/link";
import Image from "next/image";
import logo from "../../../public/Logo_Icon-01_RGB_Full_Color.jpg";
import Button from "@/modules/Button";

export default function Navbar() {
  return (

    <nav className="w-full px-20 py-6 bg-transparent flex justify-between items-center text-sm fixed">
      {/* App logo */}
      <Link href="/">
        <Image
          src={logo}
          alt="IH Logo"
          width={35}
          quality={100}
          placeholder="blur"
          className="object-contain"
        />
      </Link>

      {/* Navigation and buttons on the right */}
      <div className="flex space-x-6 gap-20 items-center">
        {/* Nav links */}
        <ul className="flex space-x-12">
          <li>
            <Link href="#">Services</Link>
          </li>
          <li>
            <Link href="#">Discover</Link>
          </li>
          <li>
            <Link href="#">How it Works</Link>
          </li>
          <li>
            <Link href="#">Login</Link>
          </li>
        </ul>

        {/* Buttons */}
        <div className="flex space-x-4">
          <Button href="#">Join as Influencer</Button>
          <Button href="#" variant="outline">Sign up</Button>
        </div>
      </div>
    </nav>
  );
}
