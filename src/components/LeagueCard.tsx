export interface League {
  idLeague: string;
  strLeague: string;
  strSport: string;
  strLeagueAlternate?: string;
}

interface LeagueCardProps {
  league: League | null | undefined;
  badge?: string;
  onClick: (leagueId: string) => void;
  noBadgeKey: string;
}

const PLACEHOLDER = "https://via.placeholder.com/60x60?text=No+Badge";

export default function LeagueCard({
  league,
  badge,
  onClick,
  noBadgeKey,
}: LeagueCardProps) {
  if (!league) return null;

  let imageSrc: string | null = null;

  if (badge === noBadgeKey) imageSrc = PLACEHOLDER;
  else if (typeof badge === "string") imageSrc = badge;

  return (
    <div className="league-card" onClick={() => onClick(league?.idLeague)}>
      <div className="league-name">{league?.strLeague}</div>
      <div className="league-sport">{league?.strSport}</div>

      {league.strLeagueAlternate && (
        <div className="league-alt">{league?.strLeagueAlternate}</div>
      )}

      {imageSrc && <img src={imageSrc} alt="badge" className="badge" />}
    </div>
  );
}
