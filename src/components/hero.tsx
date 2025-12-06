import type { StaticImageData } from "next/image";
import Image from "next/image";

interface HeroProps {
  imgData: StaticImageData;
  imgAlt: string;
  title: string;
}

export default function Hero(prop: HeroProps) {
  return (
    <div className="relative h-screen">
      <div className="absolute -z-10 inset-0 ">
        <Image
          src={prop.imgData}
          alt={prop.imgAlt}
          fill
          style={{ objectFit: "cover" }}
        />
      </div>
      <div className="pt-48 flex justify-center items-center">
        <h1 className="text-white text-6xl">{prop.title}</h1>
      </div>
    </div>
  );
}
