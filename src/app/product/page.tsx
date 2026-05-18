import { Card, Button } from "flowbite-react";
import Image from "next/image";

export function ProductCard() {
  return (
    <Card className="max-w-sm group hover:shadow-xl transition duration-300">

      {/* Product Image */}
      <div className="overflow-hidden rounded-t-lg">
        <Image
          src="https://i.etsystatic.com/57094838/r/il/9cc1b0/6887007985/il_fullxfull.6887007985_6kx1.jpg"
          alt="Product"
          width={400}
          height={300}
          className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
        />
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <h5 className="text-lg font-semibold text-gray-900 dark:text-white">
          Oversized T-Shirt
        </h5>

        <p className="text-sm text-gray-500">
          Premium cotton, comfortable fit
        </p>

        {/* Price */}
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900 dark:text-white">
            $19.99
          </span>
          <span className="text-sm line-through text-gray-400">
            $29.99
          </span>
        </div>

        {/* Add to Cart Button ONLY */}
        <div className="pt-2">
          <Button size="sm" className="w-full">
            Add to Cart
          </Button>
        </div>
      </div>

    </Card>
  );
}