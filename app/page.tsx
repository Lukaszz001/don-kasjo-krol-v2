"use client";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import { useState } from "react";

export default function Home() {
  const [copied, setCopied] = useState(false);
  const [copiedSpinbara, setCopiedSpinbara] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("KASJO");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopySpinbara = () => {
    navigator.clipboard.writeText("KASJO");
    setCopiedSpinbara(true);
    setTimeout(() => setCopiedSpinbara(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#111112] text-white font-sans flex flex-col items-stretch px-0">
      {/* Slimmer, premium header */}
      <header className="w-full sticky top-0 z-30 bg-gradient-to-br from-[#1a1010] to-[#18181b] backdrop-blur border-b border-[#222] flex items-center justify-center px-2 sm:px-8 py-2 shadow-lg">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 w-full max-w-5xl mx-auto justify-start sm:justify-center">
          <div className="flex items-center gap-2 w-full sm:w-auto justify-between ">
            <a href="https://kick.com/donkasjo" target="_blank" rel="noopener noreferrer">
              <button className="text-white px-4 py-2 rounded-full font-bold text-xs shadow transition-colors cursor-pointer flex items-center justify-center">
                <Image src="/kick-logo.svg" alt="Kick Logo" width={60} height={24} className="h-6 w-auto" />
              </button>
            </a>
            <span className="text-xs text-green-500 font-bold whitespace-nowrap ml-2 sm:ml-0">● LIVE</span>
          </div>
          <span className="hidden md:inline bg-[#18181b] px-3 py-1 rounded text-xs border border-[#222] text-white/80">STREAMY CODZIENNIE O 19 NA KICKU</span>
        </div>
      </header>

      {/* Hero Section with headline and promo cards */}
      <section className="w-full relative flex flex-col items-center justify-center min-h-[420px] py-12 px-4 bg-gradient-to-br from-[#1a1010] to-[#18181b] overflow-hidden shadow-lg">
        <div className="absolute inset-0 bg-[url('/background.jpg')] bg-center bg-no-repeat bg-cover opacity-10 pointer-events-none" />
        <div className="max-w-6xl w-full mx-auto flex flex-col items-center z-10 relative">
          <div className="flex items-center gap-2">
          <Image src="/icon.png" alt="Logo" width={250} height={250} className="rounded-xl shadow-md" />
        </div>
        {/* Recommended Casinos - stacked wide cards */}
<section className="w-full mb-12">
  <h2 className="text-3xl font-extrabold mb-10 text-center">Polecane <span className="text-theme-red">kasyna</span></h2>
  <div className="flex flex-col gap-8">
{/* PODMIENIONA SEKCJA BANEROWA */}
<div className="w-full flex flex-col gap-8">

  
{/* Baner – Stake (TOP1) */}
<div className="w-full bg-gradient-to-br from-[#7F1D1D] via-[#B91C1C] to-[#450A0A] rounded-3xl p-8 pt-12 pl-12 flex flex-col md:flex-row items-center gap-6 shadow-xl border border-red-700/60 relative">

  {/* TOP badge */}
  <div className="absolute -top-5 -left-5 rotate-[-12deg] bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 text-black text-sm font-extrabold px-6 py-2 rounded-md shadow-2xl animate-pulse border border-yellow-200 z-20">
    🏆 TOP1
  </div>

  {/* glow */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,215,0,0.25),transparent_45%)] pointer-events-none rounded-3xl" />

  {/* logo */}
  <div className="flex-shrink-0 flex flex-col items-center w-40 relative z-10">
    <Image
      src="/stake.png"
      alt="Stake Logo"
      width={200}
      height={200}
      className="mb-2"
    />
  </div>

  {/* content */}
  <div className="flex-1 flex flex-col gap-2 relative z-10">
    <div className="bg-[#2A0A0A]/80 rounded-xl px-4 py-2 text-center text-lg font-bold text-white">
      3,5% DOŻYWOTNIEGO ZWROTU!
    </div>

    <div className="text-sm text-gray-100">
      <span className="font-bold">Największe plusy:</span>{" "}
      Z kodem KASJOWIN 3.5% rakeback + turnieje + bonusy VIP.
    </div>
  </div>

  {/* CTA */}
  <div className="flex flex-col gap-2 w-40 relative z-10">
    <span className="text-xs text-gray-300 text-center">
      Kliknij aby skopiować
    </span>

    <button
      className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-300 text-black rounded-full px-4 py-2 font-bold text-sm shadow-lg border border-yellow-200 hover:scale-105 transition cursor-pointer"
      type="button"
      onClick={() => {
        navigator.clipboard.writeText("KASJO");
        (window as any).gtag?.("event", "copy_code", {
          code: "KASJOWIN",
          banner: "Stake",
        });
      }}
    >
      KOD: KASJOWIN
    </button>

    <a
      href="https://stake.jp/?offer=kasjowin&c=KasjoWin"
      target="_blank"
      rel="noopener noreferrer"
    >
      <button
        type="button"
        className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-300 text-black rounded-full px-4 py-2 font-bold text-sm shadow-lg border border-yellow-200 hover:scale-105 transition w-full cursor-pointer"
      >
        Odbierz bonus →
      </button>
    </a>

    <Link href="/wager-race" className="w-full">
      <button
        type="button"
        className="bg-[#2A0A0A]/90 hover:bg-[#3A0E0E] text-yellow-300 rounded-full px-4 py-2 font-bold text-sm shadow-lg border border-yellow-400/70 hover:scale-105 transition w-full cursor-pointer"
        onClick={() =>
          (window as any).gtag?.("event", "wager_race_click", {
            banner: "Stake",
          })
        }
      >
        WAGER RACE
      </button>
    </Link>
  </div>
</div>
  

    {/* Baner – Punter */}
<div className="w-full bg-gradient-to-br from-[#4B2E1E] via-[#6B3E26] to-[#2E1A12] rounded-3xl p-8 flex flex-col md:flex-row items-center gap-6 shadow-xl border border-[#6B3E26]/60 relative">
  
  <div className="flex-shrink-0 flex flex-col items-center w-40">
    <Image
      src="/punter2.png"
      alt="Punter Logo"
      width={200}
      height={200}
      className="mb-2"
    />
  </div>

  <div className="flex-1 flex flex-col gap-2">
    <div className="bg-[#1E120C]/80 rounded-xl px-4 py-2 text-center text-lg font-bold mb-2 text-white drop-shadow-[0_1px_4px_#6B3E26cc]">
      100% BONUS POWITALNY + 200 FS
    </div>

    <div className="text-sm text-gray-100 mb-2">
      <span className="font-bold">Największe plusy:</span> Bonus powitalny 100% aż do 2250 PLN + 200 darmowych spinów!
    </div>
  </div>

  <div className="flex flex-col gap-2 w-40 relative">
    <a
      href="https://mrp.naralvin.com/?mid=357160_2060521"
      className="group"
      target="_blank"
      rel="noopener noreferrer"
    >
      <button
        className="bg-gradient-to-r from-[#4B2E1E] via-[#6B3E26] to-[#2E1A12] cursor-pointer hover:from-[#2E1A12] hover:to-[#4B2E1E] text-white rounded-full px-4 py-2 font-bold text-sm drop-shadow-[0_1px_4px_#6B3E26cc] border border-white border-opacity-80 border-[1.5px] transition-all duration-300 w-full"
        onClick={() =>
          (window as any).gtag?.("event", "external_click", {
            link_url: "https://mrp.naralvin.com/?mid=357160_2060521",
            banner: "Punter",
          })
        }
      >
        Odbierz bonusy →
      </button>
    </a>
  </div>
</div>


  
 {/* Baner – SlotsGem */}
<div className="w-full bg-gradient-to-br from-[#2E1065] via-[#6B21A8] to-[#1E0A3C] rounded-3xl p-8 flex flex-col md:flex-row items-center gap-6 shadow-xl border border-purple-700/60 relative">

  <div className="flex-shrink-0 flex flex-col items-center w-40">
    <Image
      src="/slotsgem.png"
      alt="SlotsGem Logo"
      width={200}
      height={200}
      className="mb-2"
    />
  </div>

  <div className="flex-1 flex flex-col gap-2">
    <div className="bg-[#1A082E]/80 rounded-xl px-4 py-2 text-center text-lg font-bold mb-2 text-white drop-shadow-[0_1px_4px_#A855F7cc]">
      120% BONUS POWITALNY +125 FS
    </div>

    <div className="text-sm text-gray-100 mb-2">
      <span className="font-bold">Największe plusy:</span>{" "}
      120% do 2400 PLN i 125 darmowych spinów, 5950 PLN w pakiecie powitalnym.
    </div>
  </div>

  <div className="flex flex-col gap-2 w-40 relative">

    <span className="text-xs text-gray-300 text-center">
      Kliknij, aby skopiować
    </span>

    <button
      type="button"
      className="bg-gradient-to-r from-[#581C87] via-[#7E22CE] to-[#4C1D95] cursor-pointer hover:from-[#4C1D95] hover:to-[#581C87] text-white rounded-full px-4 py-2 font-bold text-sm drop-shadow-[0_1px_4px_#A855F7cc] border border-white border-opacity-80 border-[1.5px] transition-all duration-300 w-full"
      onClick={() => {
        navigator.clipboard.writeText("KASJOWIN");

        (window as any).gtag?.("event", "copy_code", {
          code: "KASJOWIN",
          banner: "SlotsGem",
        });
      }}
    >
      KOD: KASJOWIN
    </button>

    <a
      href="https://mio.novarao.com/redirect.aspx?pid=107758&lpid=690&bid=1487"
      className="group"
      target="_blank"
      rel="noopener noreferrer"
    >
      <button
        type="button"
        className="bg-gradient-to-r from-[#581C87] via-[#7E22CE] to-[#4C1D95] cursor-pointer hover:from-[#4C1D95] hover:to-[#581C87] text-white rounded-full px-4 py-2 font-bold text-sm drop-shadow-[0_1px_4px_#A855F7cc] border border-white border-opacity-80 border-[1.5px] transition-all duration-300 w-full"
        onClick={() =>
          (window as any).gtag?.("event", "external_click", {
            link_url:
              "https://mio.novarao.com/redirect.aspx?pid=107758&lpid=690&bid=1487",
            banner: "SlotsGem",
          })
        }
      >
        Odbierz bonusy →
      </button>
    </a>

  </div>
</div>

{/* Baner – Dudespin */}
<div className="w-full bg-gradient-to-br from-[#713F12] via-[#CA8A04] to-[#422006] rounded-3xl p-8 flex flex-col md:flex-row items-center gap-6 shadow-xl border border-yellow-600/60 relative">

  <div className="flex-shrink-0 flex flex-col items-center w-40">
    <Image
      src="/dude.png"
      alt="Dudespin Logo"
      width={200}
      height={200}
      className="mb-2"
    />
  </div>

  <div className="flex-1 flex flex-col gap-2">
    <div className="bg-[#2A1804]/80 rounded-xl px-4 py-2 text-center text-lg font-bold mb-2 text-white drop-shadow-[0_1px_4px_#FACC15cc]">
      100% BONUS POW
