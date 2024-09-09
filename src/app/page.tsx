import Image from "next/image";
import Button from "../../components/Button";

export default function Home() {
  return (
    <div className="flex items-center justify-center   flex-col gap-3 h-[100vh]">
      <Button>run it up and more to this </Button>
      <Button variant="outline" disable={true}>
        sign up
      </Button>
      <Button variant="outline">sign up</Button>
      <Button variant="clear">sign up</Button>
      <Button variant="solidBlack">Sign up</Button>
    </div>
  );
}
