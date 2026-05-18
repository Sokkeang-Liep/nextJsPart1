

import { Card } from "flowbite-react";

export function CarouselComponent() {
  return (
    <Card
      className="max-w-sm"
      imgAlt="Meaningful alt text for an image that is not purely decorative"
      imgSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjTCMAHJcqVoe0JtmyIIFT3HxeD7EBY0rLXw&s"
    >
      <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        Cute Cat
      </h5>
      <p className="font-normal text-gray-700 dark:text-gray-400">
        Here is the cutes cat in the store
      </p>
    </Card>
    
  );
}
