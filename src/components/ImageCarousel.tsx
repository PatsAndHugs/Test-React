import Img1 from "/ryzabase.png";
import Img2 from "/ff14.jpg";

import { useState } from "react";
interface CurrentIndexProp {
  onCurrentImgIndexChange: (data: number) => void;
}

function ImageCarousel({ onCurrentImgIndexChange }: CurrentIndexProp) {
  const ImgList = [Img1, Img2];
  const [imgIndex, setImgIndex] = useState(0);
  const btnIndexActive = "flex-auto bg-white/50 rounded-full h-3 w-3";
  const btnIndexInactive = "flex-auto bg-blue-500 rounded-full h-3 w-3";
  const imgIndexIndicatorKey: string = "imageIndicator";
  return (
    <div className="container mx-auto ">
      <div className="flex justify-between relative">
        <div className="flex-auto">
          <img src={ImgList.at(imgIndex)} />
        </div>
        <div className="flex-auto absolute inset-y-0 left-0 h-full font-bold text-4xl bg-white/50 ">
          <button
            className="h-full"
            onClick={() => {
              const newIndex: number =
                imgIndex === 0 ? ImgList.length - 1 : imgIndex - 1;
              setImgIndex(newIndex);
              onCurrentImgIndexChange(newIndex);
            }}
          >
            &larr;
          </button>
        </div>
        <div className="flex-auto absolute inset-y-0 right-0 h-full font-bold text-4xl bg-white/50">
          <button
            className="h-full"
            onClick={() => {
              const newIndex: number =
                imgIndex === ImgList.length - 1 ? 0 : imgIndex + 1;
              setImgIndex(newIndex);
              onCurrentImgIndexChange(newIndex);
            }}
          >
            &rarr;
          </button>
        </div>

        <div className="flex-auto absolute bottom-0 left-1/2 -translate-x-1/2 flex space-x-2">
          {[...Array(ImgList.length)].map((_, index) => (
            <button
              key={imgIndexIndicatorKey + index}
              className={imgIndex === index ? btnIndexInactive : btnIndexActive}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ImageCarousel;
