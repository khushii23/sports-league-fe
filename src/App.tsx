import { useEffect, useMemo, useState } from "react";
import { fetchLeagues, fetchLeagueBadge } from "./apis/api";

import SearchBar from "./components/SearchBar";
import SportFilter from "./components/SportFilter";
import LeagueList from "./components/LeagueList";
import "./App.css";

/* ================= TYPES ================= */

export interface League {
  idLeague: string;
  strLeague: string;
  strSport: string;
}

type BadgeMap = Record<string, string>;

const NO_BADGE = "NO_BADGE";

/* =============== DEBOUNCE HOOK =============== */

function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}

/* ================= COMPONENT ================= */

export default function App() {
  const [leagues, setLeagues] = useState<League[]>([]);
  const [search, setSearch] = useState<string>("");
  const [sport, setSport] = useState<string>("");
  const [badges, setBadges] = useState<BadgeMap>({});
  const [loading, setLoading] = useState<boolean>(true);

  /* ---------- Fetch leagues once ---------- */
  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        const data = await fetchLeagues();
        if (mounted) setLeagues(data ?? []);
      } catch (err) {
        console.error("Failed to fetch leagues:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, []);

  /* ---------- Debounced search ---------- */
  const debouncedSearch = useDebounce<string>(search, 300);

  /* ---------- Unique sports ---------- */
  const sports = useMemo<string[]>(() => {
    if (!leagues.length) return [];
    return [...new Set(leagues.map((l) => l?.strSport).filter(Boolean))];
  }, [leagues]);

  /* ---------- Filtered leagues ---------- */
  const filteredLeagues = useMemo<League[]>(() => {
    if (!leagues.length) return [];

    const searchLower = debouncedSearch.toLowerCase();

    return leagues.filter((l) => {
      if (!l) return false;

      const matchSearch = l.strLeague
        ?.toLowerCase()
        .includes(searchLower);

      const matchSport = sport ? l.strSport === sport : true;

      return matchSearch && matchSport;
    });
  }, [leagues, debouncedSearch, sport]);

  /* ---------- Badge caching ---------- */
  const handleLeagueClick = async (leagueId: string) => {
    if (!leagueId || badges[leagueId]) return;

    try {
      const badge = await fetchLeagueBadge(leagueId);

      setBadges((prev) => ({
        ...prev,
        [leagueId]: badge || NO_BADGE,
      }));
    } catch (err) {
      console.error("Failed to fetch badge:", err);

      setBadges((prev) => ({
        ...prev,
        [leagueId]: NO_BADGE,
      }));
    }
  };

  /* ---------- Loading UI ---------- */
  if (loading) {
    return <div className="loading">Loading leagues...</div>;
  }

  /* ---------- Render ---------- */
  return (
    <div className="app-container">
      <h1 className="app-title">Sports Leagues</h1>

      <div className="controls">
        <SearchBar value={search} onChange={setSearch} />
        <SportFilter sports={sports} value={sport} onChange={setSport} />
      </div>

      <LeagueList
        leagues={filteredLeagues}
        badges={badges}
        onLeagueClick={handleLeagueClick}
        noBadgeKey={NO_BADGE}
      />
    </div>
  );
}
