import { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import consoles from "./assets/consoles.png";
import videogames from "./assets/videogames.png";
import allGamesBg from "./assets/all_games.jpg";
import communityBg from "./assets/community.jpg";
import GamesCarousel from "./components/GamesCarousel";

const teamMembers = [
  {
    name: "Antonio Ricardo Rodriguez Gramajo",
    country: "Argentina",
    avatar: "https://res.cloudinary.com/dmhxl1rpc/image/upload/v1702685833/antonio_wbzjyu.jpg",
  },
  {
    name: "Vladimir Esquivel Andrade",
    country: "Colombia",
    avatar: "https://res.cloudinary.com/dmhxl1rpc/image/upload/v1702689533/vladimir_jd4ldg.jpg",
  },
  {
    name: "Victor Javier Del Castillo Holguin",
    country: "Perú",
    avatar: "https://res.cloudinary.com/dmhxl1rpc/image/upload/v1702687018/victor_j1yzvz.jpg",
  },
  {
    name: "Jhoan Alexander Franco Murcia",
    country: "Colombia",
    avatar: "https://res.cloudinary.com/dmhxl1rpc/image/upload/v1702686394/franco_zfhkpw.jpg",
  },
  {
    name: "Denis Alexander Piña Rodriguez",
    country: "Venezuela",
    avatar: "https://res.cloudinary.com/dmhxl1rpc/image/upload/v1702685892/denis_oxzjdj.jpg",
  },
  {
    name: "Eduardo Alejandro Mario Abrego",
    country: "Argentina",
    avatar: "https://res.cloudinary.com/dmhxl1rpc/image/upload/v1702685903/eduardo_brhcpu.jpg",
  },
  {
    name: "Eduardo Lautaro Bunkowski",
    country: "Argentina",
    avatar: "https://res.cloudinary.com/dmhxl1rpc/image/upload/v1702686394/lautaro_qtbs3x.jpg",
  },
];

const LandingPage = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <section className="w-[100%] flex flex-col items-center justify-center text-center">
      <section
        className="relative flex w-full h-[90vh] items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${allGamesBg})` }}
      >
        <div className="absolute inset-0 bg-black opacity-50" />
        <div
          data-aos-duration="2000"
          data-aos="fade-in"
          className="max-w-[700px] gap-10 flex items-center justify-evenly flex-col z-10"
        >
          <h1 className="text-3xl sm:text-7xl font-bold text-white">
            LA TIENDA DE GAMERS PARA GAMERS
          </h1>
          <p className="text-base sm:text-xl max-w-xs text-white">
            Compra juegos digitales y físicos al mejor precio del mercado
          </p>
          <div className="w-[250px] sm:w-[420px] flex items-center justify-center gap-4">
            <Link to="/home">
              <button
                type="button"
                className="w-[140px] h-[40px] sm:w-[190px] sm:h-[50px] bg-gradient-to-r from-violet-600 to-orange-600 text-white text-base sm:text-xl"
              >
                Explorar tienda
              </button>
            </Link>
          </div>
        </div>
      </section>

      <section
        data-aos-duration="2000"
        data-aos="fade-up"
        className="flex w-full h-fit py-20 sm:p-0 sm:h-[100vh] items-start justify-center overflow-hidden"
      >
        <div className="flex items-center justify-evenly gap-8 flex-col overflow-hidden h-full">
          <h1 className="text-2xl sm:text-5xl font-bold">ACCEDE A +1000 JUEGOS</h1>
          <div className="w-full">
            <GamesCarousel />
          </div>
        </div>
      </section>

      <section
        data-aos-duration="2000"
        data-aos="fade-up"
        className="hidden sm:grid grid-cols-2 grid-rows-3 w-10/12 h-[100vh] items-center justify-center py-12"
      >
        <img
          data-aos="fade-right"
          data-aos-duration="2000"
          src={consoles}
          alt="consoles"
          className="col-start-1 col-end-2 row-start-1 row-end-3 w-[80%] h-auto object-contain justify-self-center"
        />
        <div className="flex items-end h-full gap-8 flex-col col-start-2 col-end-3 row-start-1 row-end-2 text-right">
          <h1 className="text-5xl font-bold w-[60%]">DE TODAS LAS CONSOLAS</h1>
        </div>
        <div className="flex items-start h-full gap-8 flex-col col-start-1 col-end-2 row-start-3 row-end-4 text-left">
          <h1 className="text-5xl font-bold w-[50%]">EN FORMATO FÍSICO Y/O DIGITAL</h1>
        </div>
        <img
          data-aos="fade-left"
          data-aos-duration="2000"
          src={videogames}
          alt="videogames"
          className="col-start-2 col-end-3 row-start-2 row-end-4 w-[70%] h-auto object-contain justify-self-center"
        />
      </section>

      <section
        data-aos-duration="2000"
        data-aos="fade-up"
        className="relative flex w-full h-[90vh] items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${communityBg})` }}
      >
        <div className="absolute inset-0 bg-black opacity-50" />
        <div className="flex items-center gap-8 flex-col mt-[50px] z-10">
          <h1 className="text-3xl sm:text-7xl font-bold text-white">SE PARTE DE LA COMUNIDAD</h1>
          <div className="w-auto flex items-center justify-center">
            <Link to="/home">
              <button
                type="button"
                className="w-[140px] h-[40px] sm:w-[190px] sm:h-[50px] bg-gradient-to-r from-violet-600 to-orange-600 text-white text-base sm:text-xl"
              >
                Ir a la tienda
              </button>
            </Link>
          </div>
        </div>
      </section>

      <section className="text-gray-400 bg-gray-900 body-font w-full">
        <div className="container px-5 py-24 mx-auto">
          <div className="flex flex-col text-center w-full mb-20">
            <h1 className="sm:text-3xl text-2xl font-medium title-font mb-4 text-white">
              Nuestro Equipo Colaborador
            </h1>
          </div>
          <div className="flex flex-wrap -m-2">
            {teamMembers.map((member) => (
              <div key={member.name} className="p-2 lg:w-1/3 md:w-1/2 w-full">
                <div className="h-full flex items-center border-gray-800 border p-4 rounded-lg">
                  <img
                    alt={member.name}
                    className="w-16 h-16 bg-gray-100 object-cover object-center flex-shrink-0 rounded-medium mr-4"
                    src={member.avatar}
                  />
                  <div className="flex-grow text-left">
                    <h2 className="text-white title-font font-medium">{member.name}</h2>
                    <p className="text-gray-500">{member.country}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
};

export default LandingPage;
