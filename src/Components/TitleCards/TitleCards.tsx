import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { tmdbOptions } from "../../utils/config";

interface MovieCard {
  id: number;
  original_title: string;
  backdrop_path: string | null;
}

const TitleCards = ({
  title,
  category,
}: {
  title: string;
  category: string;
}) => {
  const [apiData, setApiData] = useState<MovieCard[]>([]);
  const cardsRef = useRef<HTMLDivElement | null>(null);

  const handleWheel = (event: WheelEvent) => {
    event.preventDefault();
    if (!cardsRef.current) return;
    cardsRef.current.scrollLeft += event.deltaY;
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${category === "trending" ? "popular" : category ? category : "now_playing"
      }?language=en-US&page=1`,
      tmdbOptions
    )
      .then((res) => res.json())
      .then((res) => setApiData(res.results || []))
      .catch((err) => console.error(err));

    const element = cardsRef.current;
    if (element) {
      element.addEventListener("wheel", handleWheel);
    }

    return () => {
      if (element) {
        element.removeEventListener("wheel", handleWheel);
      }
    };
  }, [category]);

  return (
    <div className="mt-[50px] mb-[30px]">
      <h2 className="mb-2">{title ? title : "Popular on Netflix"}</h2>

      <div className="flex gap-2.5 overflow-x-scroll no-scrollbar" ref={cardsRef}>
        {apiData.map((card, index) => (
          <Link to={`/player/${card.id}`} className="relative min-w-[240px]" key={index}>
            <img
              src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`}
              alt=""
              className="w-[240px] rounded cursor-pointer"
            />
            <p className="absolute bottom-2.5 right-2.5 text-white">{card.original_title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TitleCards;
