"use client";

import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { IoBookmark, IoBookmarkOutline } from "react-icons/io5";
import { RenderStars } from "@/modules/RenderRating";

interface ViewPackageDetailsProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface Review {
  author: string;
  rating: number;
  date: string;
  content: string;
}

const reviews: Review[] = [
  {
    author: "Albert Roland",
    rating: 5,
    date: "Nov 23, 2024",
    content:
      "Sandy made me a great design. I'm glad I hired her, because I would have never been able to do something like this. I will use her again for future projects",
  },
  {
    author: "Anita Henry",
    rating: 5,
    date: "Nov 23, 2024",
    content:
      "Sandy made me a great design. I'm glad I hired her, because I would have never been able to do something like this. I will use her again for future projects",
  },
];

export default function ViewPackageDetails({
  open,
  onOpenChange,
}: ViewPackageDetailsProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="md:h-[80vh] h-[100dvh] md:max-w-[60%] lg:max-w-[70%] max-h-[100dvh] md:max-h-[80vh] p-0">
        <DialogHeader className="p-6 flex-row items-center gap-4 border-b">
          Package Details
        </DialogHeader>

        <div className="grid overflow-y-auto  md:grid-cols-5 gap-6 p-6">
          <div className="md:col-span-3 space-y-6">
            <Image
              src="/dummy_image.jpg"
              alt="Profile picture"
              width={64}
              height={64}
              className="rounded-lg object-cover w-full h-[40vh] md:h-[45vh]"
            />

            <div className="space-y-4 md:flex flex-col hidden">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold">Reviews</h3>
                <RenderStars rating={4.9} />
                <span className="font-medium">4.9</span>
                <span className="text-sm text-[#888]">(159)</span>
              </div>
              <div className="space-y-2">
              <h3 className="font-semibold">Description</h3>
              <p className="text-[16px] text-[#888]">
                I like to post videos on tiktok that are either about New
                Zealand or capturing my life in the moment. I gained a lot of my
                following due to my resemblance to Emma Chamberlain, but my
                followers stayed due to my content being interesting as I am
                from.
              </p>
            </div>
              {/* <div className="space-y-4">
                {reviews.map((review, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{review.author}</h4>
                      <span className="text-sm text-[#888] text-muted-foreground">
                        {review.date}
                      </span>
                    </div>
                    <div className="flex">
                      <RenderStars rating={review.rating} />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {review.content}
                    </p>
                  </div>
                ))}
              </div> */}
            </div>
          </div>

          <div className="md:col-span-2 space-y-6">
            <div className="flex-1 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="font-medium">Samuel Meshach</span>
                  <div className="text-sm text-[#888]">@alexbaby</div>
                </div>
                <Button variant="ghost" size="icon">
                  <IoBookmarkOutline className="text-lg sm:text-xl md:text-[23px]" />
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Crypto, Technology & Web3
              </p>
              <div className="flex items-center gap-1 mt-1">
                <RenderStars rating={4.9} />
                <span className="text-sm font-medium ml-1">4.9</span>
              </div>
              <Button className="bg-black hover:bg-black/90 dark:bg-white dark:text-black text-white">View Profile</Button>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">Pllaatform</span>
                <span className="font-medium">Instagram</span>
              </div>
              <hr />
              <div className="flex justify-between items-center">
                <span className="text-sm">Category</span>
                <span className="font-medium">Reel</span>
              </div>
              <hr />
              <div className="flex justify-between items-center">
                <span className="text-sm">Price</span>
                <span className="font-medium">$150</span>
              </div>
            </div>

            <div className="space-y-3">
              <Button className="w-full bg-[#9333EA] hover:bg-[#7928CA]">
                Book now
              </Button>
            </div>

            
          </div>

          <div className="space-y-4 ">
            <hr />
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold">Reviews</h3>
              <RenderStars rating={4.9} />
              <span className="font-medium">4.9</span>
              <span className="text-sm text-[#888]">(159)</span>
            </div>
            <div className="space-y-4">
              {reviews.slice(0,1).map((review, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">{review.author}</h4>
                    <span className="text-sm text-[#888] text-muted-foreground">
                      {review.date}
                    </span>
                  </div>
                  <div className="flex">
                    <RenderStars rating={review.rating} />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {review.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
