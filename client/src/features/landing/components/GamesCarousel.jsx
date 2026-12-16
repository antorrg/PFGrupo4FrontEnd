import { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Spinner } from "@nextui-org/react";
import { fetchPublicGames } from "../../games/services/gamesService";

const GamesCarousel = () => {
  const [games, setGames] = useState({});
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay: true,
    autoplaySpeed: 1500,
    pauseOnHover: true,
  };

  useEffect(() => {
    let active = true;
    const loadGames = async () => {
      try {
        const data = await fetchPublicGames({ page: 0, size: 10 });
        if (active) setGames(data);
      } catch {
        // Silencioso en carrusel decorativo
      }
    };
    loadGames();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      {games.videogames ? (
        <Slider {...settings} className="flex items-center justify-center">
          {games.videogames.map((game, index) => (
            <div className="h-[200px] sm:w-[300px] sm:h-[400px]" key={game.id || game.name}>
              <img
                src={game.image}
                alt={`imagen-${index}`}
                className="object-cover h-full w-full"
              />
            </div>
          ))}
        </Slider>
      ) : (
        <div className="flex justify-center py-8">
          <Spinner color="secondary" size="lg" />
        </div>
      )}
    </div>
  );
};

export default GamesCarousel;
