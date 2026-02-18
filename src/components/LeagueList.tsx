import LeagueCard, { League } from "./LeagueCard";

interface LeagueListProps {
  leagues: League[];
  badges: Record<string, string>;
  onLeagueClick: (leagueId: string) => void;
  noBadgeKey: string;
}


export default function LeagueList({
  leagues,
  badges,
  onLeagueClick,
  noBadgeKey,
}: LeagueListProps) {
  if (!leagues.length) {
    return <div className="loading">No leagues found.</div>;
  }

  return (
    <div className="league-grid">
      {leagues.map((l) => (
        <LeagueCard
          key={l?.idLeague}
          league={l}
          badge={badges?.[l?.idLeague]}
          onClick={onLeagueClick}
          noBadgeKey={noBadgeKey}
        />
      ))}
    </div>
  );
}
