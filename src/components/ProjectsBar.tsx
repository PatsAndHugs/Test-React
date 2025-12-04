import { useState } from "react";
import ImageCarousel from "./ImageCarousel";

function ProjectBar() {
  const [itemIndex, SetItemIndex] = useState(0);
  const title: string[] = ["Atelier Ryza", "Final Fantasy 14"];
  const desc: string[] = [
    "Atelier Game with Ryza as Protagonist",
    "World Renowned mmorpg with freetrial untillevell 60",
  ];

  const handleItemIndexChange = (data: number) => {
    SetItemIndex(data);
    console.log(data);
  };

  return (
    <div className="container mx-auto rounded-2xl bg-white/30 backdrop-blur-md justify-center space-x-5 ">
      <div className="flex space-x-20">
        <div className="flex-auto w-1/2">
          <ImageCarousel onCurrentImgIndexChange={handleItemIndexChange} />
        </div>
        <div className="flex-auto font-bold flex flex-col justify-center space-y-10">
          <h1 className="text-4xl">{title.at(itemIndex)}</h1>
          <p className="text-xl">{desc.at(0)}</p>
        </div>
      </div>
    </div>
  );
}

export default ProjectBar;
