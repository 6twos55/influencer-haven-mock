import Image from "next/image";
import FaqTiles from "../../../modules/landing/FaqTiles";
import questionmarks from "../../../../public/questionmarks.svg";

interface FAQ {
  faqs: {
    faqId: string;
    question: string;
    answer: string;
  }[];
}

const FAQ = ({ faqs }: FAQ) => {
  return (
    <section className="relative overflow-x-clip overflow-hidden" id="faq">
      <div className="absolute right-0 -top-7 transform translate-x-1/3 -translate-y-1/2 w-[250px] h-[250px] sm:w-[300px] sm:h-[350px] md:w-[400px] md:h-[400px] lg:w-[450px] lg:h-[450px] bg-purple-500 rounded-full opacity-[0.4]  blur-[256px]"></div>

      <div className="pt-18 sm:pt-12 md:pt-18 mt-18 sm:mt-22 md:mt-38 mb-20 sm:mb-24 md:mb-32 sm:px-6 md:px-10 lg:px-24 w-full flex flex-col">
        <span className="mb-10 sm:mb-16 flex gap-0 sm:gap-3 lg:gap-4 items-end justify-center">
          <Image
            src={questionmarks}
            alt="Question marks image"
            height={1000}
            width={1000}
            className="hidden sm:block w-20 sm:w-32 md:w-36 lg:w-44"
          />
          <div>
            <h1 className="text-primary leading-tight text-center text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold px-1">
              Frequently Asked Questions
            </h1>
            <hr className="h-[0.5px] bg-[#A7A7A7] dark:bg-[#aeaeb2] border-none w-[40%] md:w-50%] m-auto mt-3 sm:mt-4 md:mt-5" />
          </div>
        </span>

        <div className="w-full sm:w-auto px-3 sm:px-0">
          <FaqTiles faqs={faqs} isEdit={false} />
        </div>
      </div>
    </section>
  );
};

export default FAQ;
