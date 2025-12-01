import Footer from "../../Components/Footer/Footer";
import Navbar from "../../Components/Navbar/Navbar";
import hero_banner from "../../assets/hero_banner.jpg";
import hero_title from "../../assets/hero_title.png";
import play_icon from "../../assets/play_icon.png";
import info_icon from "../../assets/info_icon.png";
import TitleCards from "../../Components/TitleCards/TitleCards";

const Home = () => {
  return (
    <div>
      <Navbar />
      <div className="relative">
        <img src={hero_banner} alt="" className="w-full [mask-image:linear-gradient(to_right,transparent,black_75%)]" />
        <div className="absolute w-full pl-[6%] bottom-0">
          <img src={hero_title} alt="" className="w-[90%] max-w-[420px] mb-[30px]" />
          <p className="max-w-[700px] text-[17px] mb-5">
            Discovering his ties to a secret ancient order, a young man living
            in modern Istanbul embarks on a perilous quest to save the city from
            an immortal enemy.
          </p>
          <div className="flex gap-2.5 mb-[50px]">
            <button className="border-0 outline-0 py-2 px-5 inline-flex items-center gap-2.5 text-[15px] font-semibold bg-white text-black rounded cursor-pointer hover:bg-[#ffffffbf]">
              <img src={play_icon} alt="" className="w-[25px]" />
              Play
            </button>
            <button className="border-0 outline-0 py-2 px-5 inline-flex items-center gap-2.5 text-[15px] font-semibold bg-[#6d6d6eb3] text-white rounded cursor-pointer hover:bg-[#6d6d6e66]">
              <img src={info_icon} alt="" className="w-[25px]" />
              More Info
            </button>
          </div>
          <TitleCards title={"Trending Now"} category={"trending"} />
        </div>
      </div>
      <div className="pl-[6%]">
        <TitleCards title={"Blockbuster Movies"} category={"top_rated"} />
        <TitleCards title={"Only on Netflix"} category={"popular"} />
        <TitleCards title={"Upcoming Movies"} category={"upcoming"} />
        <TitleCards title={"Top Picks for You"} category={"now_playing"} />
      </div>
      <Footer />
    </div>
  );
};

export default Home;
