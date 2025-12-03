import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader

import bannerImg1 from "../../../assets/banner/banner1.png";
import bannerImg2 from "../../../assets/banner/banner2.png";
import bannerImg3 from "../../../assets/banner/banner3.png";

const Banner = () => {
  return (
    <Carousel autoPlay={true} infiniteLoop={true} interval={2000}>
      <div className="reletive">
        <img src={bannerImg1} />
        {/* <button className="btn bg-primary absolute"></button> */}
        <div className="absolute bottom-20 left-23 flex items-center gap-2 ">
          <button className=" bottom-5 left-5 bg-secondary text-primary text-lg font-semibold  px-4 py-2 rounded-full">
            Track Your Parcel
          </button>
          <button className="btn btn-primary rounded-3xl">Be A Rider</button>
        </div>
      </div>
      <div className="reletive">
        <img src={bannerImg2} />
        <div className="absolute bottom-25 left-23 flex items-center gap-2 ">
          <button className=" bottom-5 left-5 bg-secondary text-primary text-lg font-semibold  px-4 py-2 rounded-full">
            Track Your Parcel
          </button>
          <button className="btn btn-primary rounded-3xl">Be A Rider</button>
        </div>
      </div>
      <div className="reletive">
        <img src={bannerImg3} />
        <div className="absolute bottom-30 left-23 flex items-center gap-2 ">
          <button className=" bottom-5 left-5 bg-secondary text-primary text-lg font-semibold  px-4 py-2 rounded-full">
            Track Your Parcel
          </button>
          <button className="btn btn-primary rounded-3xl">Be A Rider</button>
        </div>
      </div>
    </Carousel>
  );
};

export default Banner;
