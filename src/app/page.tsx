
import { CarouselComponent } from "./components/Cards/Card";


export default function Home() {
  return (
    <div className="">
    <div className="grid grid-cols-4 p-6 gap-4">
      {/* Repeats the CarouselComponent 5 times */}
      {[...Array(8)].map((_, index) => (
        <CarouselComponent key={index} />

      ))}
      

    </div>
   

    </div>


  );
}
