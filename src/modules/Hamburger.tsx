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
        <span className="flex gap-[4px] sm:gap-[6px] items-center text-white">
          <p className="text-xs sm:text-[15px]">MENU</p>
          <div className="border-2 border-white rounded-full h-5 w-5 sm:h-7 sm:w-7 flex items-center justify-center">
            <RxHamburgerMenu className="w-[14px] h-[14px] sm:w-5 sm:h-5" />
          </div>
        </span>
      </SheetTrigger>

      <SheetContent className="bg-white dark:bg-[#121212] border-none px-3 sm:px-4 z-[120] flex flex-col justify-between w-[240px] sm:w-[300px]">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
          <span className="flex flex-col py-8 sm:py-10 gap-2">
            <Link
              href="#"
              className="text-[15px] sm:text-base flex gap-2 items-center hover:bg-gray-200 dark:hover:bg-gray-800 hover:rounded-md px-3 py-4 transition-all duration-300"
            >
              <FaServicestack />
              <p className="">Services</p>
            </Link>
            <Link
              href="#"
              className="text-[15px] sm:text-base flex gap-2 items-center hover:bg-gray-200 dark:hover:bg-gray-800 hover:rounded-md px-3 py-4 transition-all duration-300"
            >
              <FaCcDiscover />
              <p className="">Discover</p>
            </Link>
            <Link
              href="#"
              className="text-[15px] sm:text-base flex gap-2 items-center hover:bg-gray-200 dark:hover:bg-gray-800 hover:rounded-md px-3 py-4 transition-all duration-300"
            >
              <FaQuestion />
              <p className="">How it Works</p>
            </Link>
            <Link
              href="#"
              className="text-[15px] sm:text-base flex gap-2 items-center hover:bg-gray-200 dark:hover:bg-gray-800 hover:rounded-md px-3 py-4 transition-all duration-300"
            >
              <RiLoginBoxLine />
              <p className="">Login</p>
            </Link>

            <div className="flex gap-2 sm:gap-4 mt-4">
              <Button href="#" className="text-[13px] sm:text-base">Join as Influencer</Button>
              <Button href="#" variant="outline" className="text-black dark:text-white text-[13px] sm:text-base">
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
