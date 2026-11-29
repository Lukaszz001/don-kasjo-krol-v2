"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export default function WagerRacePage() {
  const [search, setSearch] = useState("");

  const rewards: Record<number, string> = {
    1: "4150 USD",
    2: "1100 USD",
    3: "600 USD",
    4: "400 USD",
    5: "250 USD",
    6: "150 USD",
    7: "100 USD",
    8: "100 USD",
    9: "100 USD",
    10: "101 USD",
    11: "70 USD",
    12: "70 USD",
    13: "70 USD",
    14: "50 USD",
    15: "50 USD",
    16: "50 USD",
    17: "50 USD",
    18: "30 USD",
    19: "30 USD",
    20: "30 USD",
    21: "101 USD",
  };

  const data: [string, number][] = [
    ["Patrycjastake", 166829.66],
    ["Marwelikastake", 70649.89],
    ["Nikson201", 47886.40],
    ["Szymberq", 45591.05],
    ["TwojaModelka", 43798.67],
    ["ravter1993", 24659.18],
    ["Lajgota", 23260.64],
    ["StM99", 22963.67],
    ["Vernixxfq", 22901.28],
    ["solitaro", 22801.82],
    ["lysydziad", 19313.48],
    ["Dieselek20", 18011.86],
    ["Sergiejxdd", 16457.15],
    ["Kamula1", 16099.34],
    ["Niko9777", 16017.35],
    ["Labomba93", 14050.76],
    ["pysiawercia", 12882.12],
    ["mikron1337", 12603.82],
    ["MaliNNiaaK", 11752.28],
    ["Pati555", 10773.23],
    ["Wizytowka69", 10070.23],
    ["osatokrol", 10065.79],
    ["ziemi6", 9939.36],
    ["Klaaudynka4", 9707.16],
    ["Kotszef", 8901.41],
    ["Sarceli11", 8695.10],
    ["Lysinek82629", 7857.72],
    ["trewk0", 7175.71],
    ["Sandra2711", 6986.90],
    ["Andrzejdobro", 6848.13],
    ["Kaczuszka99", 6699.02],
    ["arekserek28", 6685.37],
    ["frupsulka", 5882.04],
    ["ambrozy80", 5854.05],
    ["PabloElCzepec", 5413.97],
    ["Kubanoo", 5258.26],
    ["grejbukson", 5189.94],
    ["bberni1234", 4524.54],
    ["DeloR653", 4514.89],
    ["Blazej725", 4494.75],
    ["Jordrian", 4491.22],
    ["Neversayneverj", 4366.65],
    ["Stefkaa1993", 4343.32],
    ["rybaxd123", 4101.22],
    ["varnixoo", 4014.87],
    ["Dybo87", 3735.98],
    ["anakonda9", 3692.37],
    ["Karolek4200", 3552.16],
    ["patryczekszew", 3538.29],
    ["Mittok222", 3241.90],
  ];

  const mask = (name: string) => {
    if (!name) return "";
    if (name.length <= 4) return name;
    return name.slice(0, 2) + "****" + name.slice(-2);
  };

  const formatMoney = (x: number) => {
    return Number(x).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const medal = (place: number) => {
    if (place === 1) return "🥇";
    if (place === 2) return "🥈";
    if (place === 3) return "🥉";
    return "";
  };

  const rowStyle = (place: number) => {
    if (place === 1) return "bg-yellow-500/15 border-yellow-400/20";
    if (place === 2) return "bg-gray-300/10 border-gray-300/15";
    if (place === 3) return "bg-orange-500/10 border-orange-400/15";
    return "hover:bg-red-950/30 border-white/5 transition";
  };

  const prizeColor = (place: number) => {
    if (place <= 3) return "text-yellow-300 font-extrabold";
    if (place <= 21) return "text-yellow-400 font-bold";
    return "text-white/30";
  };

  const rankedData = useMemo(() => {
    return data.map(([username, wager], idx) => ({
      place: idx + 1,
      username,
      wager,
      reward: rewards[idx + 1] ?? "",
    }));
  }, [data, rewards]);

  const filteredData = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rankedData;
    return rankedData.filter((row) => row.username.toLowerCase().includes(q));
  }, [rankedData, search]);

  const topThree = rankedData.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#111112] text-white px-3 md:px-6 py-8 md:py-12">
      <div className="max-w-6xl mx-auto">
        {/* TOP BAR */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#1a1010] hover:bg-[#2a1212] border border-red-900/60 px-4 py-2 text-xs md:text-sm font-bold text-red-200 transition"
          >
            ← Powrót na stronę główną
          </Link>

          <span className="text-xs uppercase tracking-wider px-3 py-1.5 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-300 font-bold">
            KOD: KASJOWIN
          </span>
        </div>

        {/* HEADER */}
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-wide">
            🏁 STAKE.COM WAGER RACE
          </h1>
          <p className="text-white/60 mt-2 text-sm md:text-base">
            TOP 50 • KWOTY WAŻONE • NAGRODY DLA MIEJSC 1–21
          </p>
        </div>

        {/* PODIUM TOP 3 */}
        {topThree.length === 3 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {topThree.map((item) => (
              <div
                key={item.place}
                className={`rounded-2xl p-5 border shadow-lg flex flex-col justify-between ${
                  item.place === 1
                    ? "bg-gradient-to-br from-yellow-500/20 via-[#1d140a] to-[#141416] border-yellow-400/50 md:order-2 md:scale-[1.02]"
                    : item.place === 2
                    ? "bg-gradient-to-br from-slate-300/15 via-[#18181b] to-[#141416] border-slate-300/30 md:order-1"
                    : "bg-gradient-to-br from-orange-500/15 via-[#1b120d] to-[#141416] border-orange-400/30 md:order-3"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{medal(item.place)}</span>
                  <span className="text-xs font-extrabold uppercase px-2.5 py-1 rounded-full bg-black/40 text-yellow-300 border border-yellow-400/20">
                    #{item.place} MIEJSCE
                  </span>
                </div>

                <div className="text-lg font-extrabold truncate mb-1">
                  {mask(item.username)}
                </div>

                <div className="text-sm text-white/70 mb-3">
                  Wager:{" "}
                  <span className="font-bold text-white">
                    ${formatMoney(item.wager)}
                  </span>
                </div>

                {item.reward && (
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-white/50 uppercase font-semibold">
                      Nagroda
                    </span>
                    <span className="text-sm font-extrabold text-yellow-300">
                      {item.reward}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* WYSZUKIWARKA */}
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Szukaj gracza po nicku..."
            className="w-full sm:w-80 rounded-xl bg-[#1a1010] border border-red-900/60 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-yellow-400/70"
          />

          <div className="text-xs text-white/50">
            Pokazano:{" "}
            <span className="font-bold text-white">{filteredData.length}</span> /{" "}
            {rankedData.length}
          </div>
        </div>

        {/* TABLE */}
        <div className="rounded-2xl overflow-hidden border border-red-900/80 shadow-xl bg-[#141416]">
          {/* HEADER ROW */}
          <div className="grid grid-cols-4 bg-[#1a1010] p-3 md:p-4 text-red-300 font-bold text-xs md:text-sm uppercase border-b border-red-900/50">
            <div className="w-12 md:w-16">#</div>
            <div className="truncate">Gracz</div>
            <div className="text-right md:text-left">Wager</div>
            <div className="text-right md:text-left">Nagroda</div>
          </div>

          {/* ROWS */}
          {filteredData.length > 0 ? (
            filteredData.map((item) => (
              <div
                key={`${item.place}-${item.username}`}
                className={`grid grid-cols-4 items-center p-3 md:p-4 border-b ${rowStyle(
                  item.place
                )}`}
              >
                <div className="w-12 md:w-16 text-white/50 font-bold">
                  {item.place}
                </div>

                <div className="font-semibold flex items-center gap-1.5 md:gap-2 truncate">
                  <span>{medal(item.place)}</span>
                  <span className="truncate">{mask(item.username)}</span>
                </div>

                <div className="text-white/85 text-right md:text-left text-sm md:text-base font-medium">
                  ${formatMoney(item.wager)}
                </div>

                <div
                  className={`text-right md:text-left text-sm md:text-base ${prizeColor(
                    item.place
                  )}`}
                >
                  {item.reward}
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-white/50 text-sm">
              Nie znaleziono gracza pasującego do wyszukiwania.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
