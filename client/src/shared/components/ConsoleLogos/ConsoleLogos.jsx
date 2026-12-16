import iconsPlatforms from "./iconsPlatforms";

const ConsoleLogos = ({ Platforms = [] }) => {
  const consoles = Platforms.map((p) => iconsPlatforms(p)).filter(
    (value, index, self) => value && self.indexOf(value) === index
  );

  return (
    <div className="flex w-fit items-center justify-start gap-2 mb-2">
      {consoles.map((plat) => (
        <img
          key={plat}
          className="w-4 h-auto"
          src={`/consoles/${plat}.svg`}
          alt={plat}
        />
      ))}
    </div>
  );
};

export default ConsoleLogos;
