import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import { FaCcDiscover, FaQuestion, FaServicestack } from "react-icons/fa";

import { RxHamburgerMenu } from "react-icons/rx";
import { RiLoginBoxLine } from "react-icons/ri";
import Button from "@/modules/Button";

export default function Hamburger() {
  return (
    <Sheet>
      <SheetTrigger className="cursor-pointer" asChild>
        <span className="flex gap-[5px] sm:gap-2 items-center text-white">
          <p className="text-[14px] sm:text-base">MENU</p>
          <div className="border-2 border-white rounded-full h-7 w-7 sm:h-10 sm:w-10 flex items-center justify-center">
            <RxHamburgerMenu className="w-[18px] h-[18px] sm:w-[25px] sm:h-[25px]" />
          </div>
        </span>
      </SheetTrigger>

      <SheetContent className="bg-white px-3 sm:px-4 z-[120] flex flex-col justify-between w-[270px] sm:w-[300px]">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
          <span className="flex flex-col py-8 sm:py-10 gap-2">
            <Link
              href="#"
              className="text-[15px] sm:text-base flex gap-2 items-center hover:bg-gray-200 hover:rounded-md px-3 py-4 transition-all duration-300"
            >
              <FaServicestack />
              <p className="">Services</p>
            </Link>
            <Link
              href="#"
              className="text-[15px] sm:text-base flex gap-2 items-center hover:bg-gray-200 hover:rounded-md px-3 py-4 transition-all duration-300"
            >
              <FaCcDiscover />
              <p className="">Discover</p>
            </Link>
            <Link
              href="#"
              className="text-[15px] sm:text-base flex gap-2 items-center hover:bg-gray-200 hover:rounded-md px-3 py-4 transition-all duration-300"
            >
              <FaQuestion />
              <p className="">How it Works</p>
            </Link>
            <Link
              href="#"
              className="text-[15px] sm:text-base flex gap-2 items-center hover:bg-gray-200 hover:rounded-md px-3 py-4 transition-all duration-300"
            >
              <RiLoginBoxLine />
              <p className="">Login</p>
            </Link>

            <div className="flex gap-2 sm:gap-4 mt-4">
              <Button href="#">Join as Influencer</Button>
              <Button href="#" variant="outline">
                Sign up
              </Button>
            </div>
          </span>
        </SheetHeader>

        <SheetFooter className="space-x-0 text-[15px] sm:text-base">
          <sub>Copyright &copy; 2024 Influencer Haven</sub>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
