import GameCard from "./GameCard";

const GameCards = ({ videogames = [] }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-start items-center gap-4 sm:flex-wrap">
      {videogames.map((element) => (
        <GameCard key={element.id} game={element} />
      ))}
    </div>
  );
};

export default GameCards;
