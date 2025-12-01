import back_arrow_icon from "../../assets/back_arrow_icon.png";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { tmdbOptions } from "../../utils/config";

const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    typeof: "",
  });

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
      tmdbOptions
    )
      .then((res) => res.json())
      .then((res) => {
        if (res.results && res.results.length > 0) {
          setApiData(res.results[0]);
        } else {
          console.error("No video results found");
        }
      })
      .catch((err) => console.error(err));
  }, [id]);
  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <img
        src={back_arrow_icon}
        alt=""
        onClick={() => {
          navigate(-1);
        }}
        className="absolute top-5 left-5 w-[50px] cursor-pointer"
      />
      <iframe
        width="90%"
        height="90%"
        src={`https://www.youtube.com/embed/${apiData.key}`}
        title={"Trailer"}
        frameBorder={"0"}
        allowFullScreen
        className="rounded-[10px]"
      ></iframe>
      <div className="flex items-center justify-between w-[90%] mt-2">
        <p>{apiData.published_at.slice(0, 4)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.typeof}</p>
      </div>
    </div>
  );
};

export default Player;
