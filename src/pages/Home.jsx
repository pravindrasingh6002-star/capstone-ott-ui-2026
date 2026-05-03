import { useState } from "react";
import { useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import MovieRow from "../components/MovieRow";
import SearchBar from "../components/SearchBar";
import Footer from "../components/Footer";

export default function Home() {
  const [search, setSearch] = useState("");
  const watchList = useSelector((state) => state.watch.list);

  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />
      <Banner />
      <SearchBar onSearch={setSearch} />

      {watchList.length > 0 && (
        <MovieRow title="Continue Watching" data={watchList} />
      )}

      {search ? (
        <MovieRow title="Search Results" isSearch query={search} />
      ) : (
        <>
          <MovieRow title="Trending Now" />
          <MovieRow title="Top Rated" />
        </>
      )}

      <Footer />
    </div>
  );
}