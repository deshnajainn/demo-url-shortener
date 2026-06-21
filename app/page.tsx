"use client";
import Navbar from "./components/Navbar";
import Resultcard from "./components/Resultcard";
import { useState } from "react";
export default function Home() {
  const [pinkMode, setPinkMode] = useState(false);
  const [url, setUrl] = useState("");
  const [shortenedUrl, setShortenedUrl] = useState("");
  return (
    <>
    <Navbar />
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-600">
      <h1 className="text-5xl font-bold bg-gradient-to-r from-fuchsia-200 to-purple-400 bg-clip-text text-transparent">URL Shortener</h1>

      <p className="mt-4 text-fuchsia-100 font-extralight">Shorten your long links easily</p>
      <input
        type="text"
        placeholder="Enter your long URL"
        className="border p-3 rounded-lg mt-6 w-96"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <div className="flex gap-4 mt-4">
      <button
        onClick={() => {
          if (!url) {
            alert("Please enter a URL");
            return;
          }
          setShortenedUrl( "https://short.ly/" + Math.random().toString(36).slice(2, 8));
          setUrl("");
        }}
        className="bg-blue-300 text-gray-500 px-6 py-3 rounded-lg mt-4"
      >
        Shorten
      </button>
<button
  onClick={() => {
    setShortenedUrl("");
    setUrl("");
  }}
  className="bg-gray-500 text-blue-300 px-6 py-3 rounded-lg mt-4"
>
  RESET
</button>
</div>
{shortenedUrl && (
  <Resultcard shortenedUrl={shortenedUrl} />
)}

    </main>
    </>
  );
}
