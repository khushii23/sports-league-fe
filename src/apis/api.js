const BASE = "https://www.thesportsdb.com/api/v1/json/3";

export const fetchLeagues = async () => {
  const res = await fetch(`${BASE}/all_leagues.php`);
  const data = await res.json();
  return data.leagues || [];
};

export const fetchLeagueBadge = async (leagueId) => {
  const res = await fetch(
    `${BASE}/search_all_seasons.php?badge=1&id=${leagueId}`,
  );
  const data = await res.json();
  return data?.seasons?.[0]?.strBadge || null;
};
