import FeedbackBox from "@/modules/landing/FeedbackBox";

interface Feedbacks {
  feedbacks: {
    id: number;
    name: string;
    picture: string;
    kind: string;
    feedback: string;
    rating: number;
  }[];
}

const Feedback = ({ feedbacks }: Feedbacks) => {
  return (
    <section className="relative my-24 sm:my-32 md:my-40 mx-0 sm:mx-5 lg:mx-4 xl:mx-8 z-10">
      <header className="text-center mb-7 mx-1 sm:mx-0 sm:mb-10 md:mb-16 font-bold">
        <h2 className="text-[19px] sm:text-[22px] md:text-[25px] lg:text-[26px] text-primary mb-1 sm:mb-0 md:mb-1">
          Testimonials
        </h2>
        <p className="text-[20px] leading-[1.2em] sm:text-[26px] md:text-[30px] lg:text-[34px]">
          We care about your opinion
        </p>
      </header>

      <FeedbackBox feedbacks={feedbacks} />
    </section>
  );
};

export default Feedback;
