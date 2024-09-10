import Image from "next/image";
import Button from "../modules/Button";
import banner from "../../public/banner.png";

export default function Home() {
  return (
    <main>
      <Image
        src={banner}
        alt="banner"
        layout="responsive"
        height={1280}
        width={1680}
        quality={100}
      />
    </main>

    // <Button>run it up and more to this </Button>
    // <Button variant="outline" disable={true}>
    //   sign up
    // </Button>
    // <Button variant="outline">sign up</Button>
    // <Button variant="clear">sign up</Button>
    // <Button variant="solidBlack">Sign up</Button>


    // <div className="flex items-center justify-center flex-col gap-3 h-[100vh]">
    // <p className="font-raleway font-bold text-4xl">
    //   Pneumonoultramicroscopicsilicovolcanoconiosis (raleway font)
    // </p>
    // <p className="font-inter font-bold text-4xl">
    //   Pneumonoultramicroscopicsilicovolcanoconiosis (inter font)
    // </p>
    // <Image src={logo} alt={""} className="w-20"/>
    // </div>
  );
}
