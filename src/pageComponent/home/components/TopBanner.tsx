
export default function TopBanner() {
  return (
    <section className="w-full h-[73vh] sm:h-[60vh] md:h-[70vh] lg:h-[95vh] bg-[url('/banner.png')] bg-cover bg-bottom relative pt-36 pb-10 md:pb-12 lg:pb-16 z-10">
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-0 dark:bg-opacity-80 h-full"></div>

      {/* Content */}
      <div className="relative flex flex-col gap-8 sm:gap-12 md:gap-14 justify-center h-full">
        {/* Banner's main text */}
        <div className="w-[83%] sm:w-[360px] md:w-[420px] lg:w-[500px] pl-4 lg:pl-8 xl:pl-16 flex flex-col gap-2">
          <h1 className="text-[#374A68] dark:text-[#E5E5FF] text-[24px] sm:text-[35px] md:text-[40px] lg:text-5xl font-semibold py-2 leading-none">
            Welcome back, <span className="text-primary">Joseph</span>
          </h1>
        </div>

        {/* Banner actions */}
        <span>
          
        </span>
      </div>
    </section>
  )
}
