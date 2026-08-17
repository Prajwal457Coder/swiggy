
// first div: swiggy ka logo
import { Link } from "react-router"

// export default function Header(){


//     return (
//         <header className="bg-[#ff5200] font-serif">
//             <div className="flex justify-between container mx-auto py-8">
//                 <img className="w-40 h-12" src="https://res.cloudinary.com/dutdah0l9/image/upload/v1720058694/Swiggy_logo_bml6he.png"></img>
//                 <div className=" text-white text-base font-bold flex gap-15 items-center">
//                     <a target="_blank" href="https://www.swiggy.com/corporate/">Swiggy Corporate</a>
//                     <a target="_blank" href="https://partner.swiggy.com/login#/swiggy">Partner with Us</a>
//                     <a className="border border-white py-3 px-4 rounded-2xl" target="_blank" href="https://www.swiggy.com/corporate/">Get The App</a>
//                     <a className="border border-black bg-black py-3 px-4 rounded-2xl "target="_blank" href="https://www.swiggy.com/corporate/">Sign in</a>
//                 </div>
//             </div>

//             <div className="pt-16 pb-8 relative">
//                  <img className="h-110 w-60 absolute top-0 left-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"></img>
//                  <img className="h-110 w-60 absolute top-0 right-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"></img>
//                 <div className="max-w-[60%] text-5xl text-white font-bold container mx-auto text-center">
//                     Order Food and groceries. Discover best restaurants. Swiggy it!
//                 </div>
//                 <div className="max-w-[70%] container mx-auto flex gap-5 mt-10">
//                  <input className="bg-white w-[40%] text-xl px-6 py-4 rounded-2xl" placeholder="Delhi, India"></input>
//                  <input className="bg-white w-[55%] text-xl px-6 py-4 rounded-2xl" placeholder="Search for restaurant and items for more"></input>
//                 </div>
//             </div>

//             <div className="max-w-[80%] container mx-auto flex">
//                 <Link to="/restaurant">
//                     <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/8/1/fa01e85b-3057-482d-9523-5289722b1df2_Food4BU.png"></img>
//                 </Link>
//                 <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1">
//                     <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/8/16/ca34e375-f1bd-4a2e-a3e7-0a20833be83b_IM4BU1.png"></img>
//                 </a>
//                 <a href="https://www.swiggy.com/dineout">
//                     <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/8/1/76c30e5a-8adb-4795-bf5b-fa64e9e9e1d3_DO4BU.png"></img>
//                 </a>
//                 <a href="https://www.swiggy.com/genie">
//                     <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/31/14033c0b-8907-420b-b72a-d26cfa68dc7b_Genie4BU.png"></img>
//                 </a>

//             </div>
//         </header>
//     )
// }








// chatgpt

import { Link } from "react-router";

export default function Header() {
  return (
    <header className="bg-[#ff5200] font-serif overflow-hidden">

      {/* ================= NAVBAR ================= */}
      <div className="container mx-auto px-4 py-6 flex items-center justify-between">
        
        {/* Logo */}
        <img
          className="w-32 md:w-40 h-auto"
          src="https://res.cloudinary.com/dutdah0l9/image/upload/v1720058694/Swiggy_logo_bml6he.png"
          alt="Swiggy"
        />

        {/* Desktop Menu */}
        <div className="hidden lg:flex text-white text-base font-bold items-center gap-6">
          <a target="_blank" href="https://www.swiggy.com/corporate/">Swiggy Corporate</a>
          <a target="_blank" href="https://partner.swiggy.com/login#/swiggy">Partner with Us</a>
          <a className="border border-white py-2 px-4 rounded-2xl" target="_blank">Get The App</a>
          <a className="bg-black py-2 px-4 rounded-2xl" target="_blank">Sign in</a>
        </div>
      </div>

      {/* ================= HERO SECTION ================= */}
      <div className="relative pt-10 pb-10 md:pt-16">

        {/* Left Image (Desktop only) */}
        <img
          className="hidden lg:block absolute top-0 left-0 w-52 h-auto"
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"
          alt=""
        />

        {/* Right Image (Desktop only) */}
        <img
          className="hidden lg:block absolute top-0 right-0 w-52 h-auto"
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"
          alt=""
        />

        {/* Text */}
        <h1 className="text-white font-bold text-center 
                       text-2xl sm:text-3xl md:text-4xl lg:text-5xl
                       max-w-3xl mx-auto px-4">
          Order Food and groceries. Discover best restaurants. Swiggy it!
        </h1>

        {/* Search Inputs */}
        <div className="container mx-auto mt-8 px-4
                        flex flex-col md:flex-row gap-4 max-w-4xl">
          <input
            className="bg-white w-full md:w-1/3 text-base md:text-lg px-4 py-3 rounded-2xl"
            placeholder="Delhi, India"
          />
          <input
            className="bg-white w-full md:w-2/3 text-base md:text-lg px-4 py-3 rounded-2xl"
            placeholder="Search for restaurant and items"
          />
        </div>
      </div>

      {/* ================= BANNERS ================= */}
      <div className="container mx-auto px-4 pb-8
                      grid grid-cols-2 sm:grid-cols-4 gap-4">

        <Link to="/restaurant">
          <img className="w-full" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/8/1/fa01e85b-3057-482d-9523-5289722b1df2_Food4BU.png" />
        </Link>

        <a href="https://www.swiggy.com/instamart">
          <img className="w-full" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/8/16/ca34e375-f1bd-4a2e-a3e7-0a20833be83b_IM4BU1.png" />
        </a>

        <a href="https://www.swiggy.com/dineout">
          <img className="w-full" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/8/1/76c30e5a-8adb-4795-bf5b-fa64e9e9e1d3_DO4BU.png" />
        </a>

        <a href="https://www.swiggy.com/genie">
          <img className="w-full" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/31/14033c0b-8907-420b-b72a-d26cfa68dc7b_Genie4BU.png" />
        </a>
      </div>

    </header>
  );
}
