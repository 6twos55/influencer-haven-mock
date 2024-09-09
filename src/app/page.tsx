import Image from "next/image";
import logo from "../../public/Logo_Icon-01_RGB_Full_Color.jpg"

export default function Home() {
  return (
    <div className="flex items-center justify-center flex-col gap-3 h-[100vh]">
      <p className="font-raleway font-bold text-4xl">
        Pneumonoultramicroscopicsilicovolcanoconiosis (raleway font)
      </p>
      <p className="font-inter font-bold text-4xl">
        Pneumonoultramicroscopicsilicovolcanoconiosis (inter font)
      </p>
      <Image src={logo} alt={""} className="w-20"/>
    </div>
  );
}
