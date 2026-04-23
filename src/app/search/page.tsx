'use client';

import React, { useState, useEffect, KeyboardEvent } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Animecard, { AnimeCardProps } from '../components/Animecard';

export default function Search() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';

  const [input, setInput] = useState(query);
  const [results, setResults] = useState<any[]>([]);
  const [acttag, setActTag] = useState<string>('All');

  const handleSearch = () => {
    if (input.trim()) {
      router.push(`/search?q=${encodeURIComponent(input.trim())}`);
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };



  useEffect(() => {
    const fetchAnime = async () => {
      let url = `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(query)}`;

      if( acttag === 'Anime' ){
        url += "&type=movie";
      }

      if( acttag === 'Manga' ){
        url = `https://api.jikan.moe/v4/manga?q=${encodeURIComponent(query)}`;
      }

      const res = await fetch(url);
      const data = await res.json();
      setResults(data.data);
    };

    if (query.trim()) fetchAnime();
  }, [query, acttag]);

  return (
    <div className="min-h-screen ">
      <div className="pt-12 md:px-40 px-8">
  <div className="relative">

    <input
      type="text"
      value={input}
      onChange={(e) => setInput(e.target.value)}
      onKeyDown={handleKeyPress}
      placeholder="Search anime..."
      className="
      w-full
      bg-transparent
      border border-white/30
      backdrop-blur-3xl
      shadow-2xl
      focus:bg-white/5
      transition
      text-zinc-200
      placeholder:text-white/40
      p-4 pr-16
      rounded-full
      outline-none
      text-base font-pop
      "
    />

    <button
      onClick={handleSearch}
      className="
      absolute right-2 top-1/2 -translate-y-1/2
      p-3 rounded-full
      bg-red-600 backdrop-blur-md
      border border-white/20
      hover:bg-red-700
      transition
      "
    >
      <img
        src="/search.png"
        alt="Search"
        className="w-5 h-5 object-contain"
      />
    </button>

  </div>
</div>

      {query && (
        <div className="flex gap-2 mt-2 justify-center">
          {['All', 'Anime', 'Manga'].map((tag) => (
            <button key={tag} onClick={() => setActTag(tag)} className={`text-base rounded-2xl p-2 shadow-2xl text-white text-nunito transition-all duration-300 ${tag === acttag ? "bg-red-800" : "bg-transparent border border-white/50 hover:bg-white/5"}`}>
              {tag}
            </button>
          ))}
        </div>
      )}

      {query && (
        <h1 className="font-pop font-semibold mt-32 text-white text-center">
          {`${acttag} Results for "${query}"`}
        </h1>
      )}

      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5  gap-4 place-items-center px-4">
        {results.map((anime,index) => (
           <Animecard key={anime.mal_id} anime={anime as AnimeCardProps} />
        ))}
      </div>
    </div>
  );
}
