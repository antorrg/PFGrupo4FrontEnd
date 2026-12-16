const iconsPlatforms = (platform) => {
  switch (platform) {
    case "PlayStation 1":
    case "PlayStation 2":
    case "PlayStation 3":
    case "PlayStation 4":
    case "PlayStation 5":
    case "PS Vita":
    case "PSP":
      return "PlayStation";
    case "Apple Macintosh":
    case "Classic Macintosh":
    case "Apple II":
    case "macOS":
      return "Apple Macintosh";
    case "iOS":
      return "iOS";
    case "Xbox One":
    case "Xbox Series S/X":
    case "Xbox 360":
      return "Xbox";
    case "Nintendo Switch":
    case "Nintendo 3DS":
    case "Nintendo DS":
    case "Nintendo DSi":
    case "Nintendo 64":
    case "GameCube":
    case "Game Boy Advance":
    case "Game Boy Color":
    case "Game Boy":
    case "SNES":
    case "NES":
    case "Neo Geo":
    case "Wii U":
    case "Wii":
      return "Nintendo";
    case "Atari":
    case "Atari 7800":
    case "Atari 5200":
    case "Atari 2600":
    case "Atari Flashback":
    case "Atari 8-bit":
    case "Atari ST":
    case "Atari Lynx":
    case "Atari XEGS":
    case "Jaguar":
      return "Atari";
    case "Genesis":
    case "SEGA":
    case "SEGA Saturn":
    case "SEGA CD":
    case "SEGA 32X":
    case "SEGA Master System":
    case "Dreamcast":
    case "Game Gear":
      return "Sega";
    case "Commodore / Amiga":
      return "Commodore-amiga";
    case "3D0":
      return "3D0";
    case "Web":
      return "Web";
    case "Android":
      return "Android";
    case "Linux":
      return "Linux";
    case "PC":
      return "Windows";
    default:
      return null;
  }
};

export default iconsPlatforms;
