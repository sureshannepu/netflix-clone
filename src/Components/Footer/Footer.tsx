import youtube_icon from "../../assets/youtube_icon.png";
import twitter_icon from "../../assets/twitter_icon.png";
import facebook_icon from "../../assets/facebook_icon.png";
import instagram_icon from "../../assets/instagram_icon.png";

const Footer = () => {
  return (
    <div className="py-[30px] px-[4%] max-w-[1000px] mx-auto">
      <div className="flex gap-5 my-10">
        <img src={youtube_icon} alt="" className="w-[30px] cursor-pointer" />
        <img src={instagram_icon} alt="" className="w-[30px] cursor-pointer" />
        <img src={twitter_icon} alt="" className="w-[30px] cursor-pointer" />
        <img src={facebook_icon} alt="" className="w-[30px] cursor-pointer" />
      </div>
      <ul className="grid grid-cols-2 sm:grid-cols-4 gap-[15px] mb-[30px] list-none">
        <li>Audio Description</li>
        <li>Help Centre</li>
        <li>Gift Cards</li>
        <li>Media Centre</li>
        <li>Investor Relations</li>
        <li>Jobs</li>
        <li>Terms of Use</li>
        <li>Privacy</li>
        <li>Legal Notices</li>
        <li>Cookie Preferences</li>
        <li>Corporate Information</li>
        <li>Contact Us</li>
      </ul>
      <p className="text-sm text-gray-500">© 1997-2023 Netflix, Inc.</p>
    </div>
  );
};

export default Footer;
