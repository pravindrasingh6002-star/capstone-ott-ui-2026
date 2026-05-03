import { useEffect, useState } from "react";
import { fetchMovies, searchMovies } from "../services/api";
import Modal from "./Modal";

export default function MovieRow({ title, isSearch, query, data }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setLoading(true);

    if (data) {
      setMovies(data);
      setLoading(false);
    } else if (isSearch && query) {
      searchMovies(query).then((res) => {
        setMovies(res);
        setLoading(false);
      });
    } else {
      fetchMovies().then((res) => {
        setMovies(res);
        setLoading(false);
      });
    }
  }, [query, data]);

  if (loading) {
    return <p className="text-white px-8 mt-4">Loading...</p>;
  }

  return (
    <div className="px-8 mt-8 text-white">
      
      {/* Section Title */}
      <h2 className="text-xl font-bold mb-3 hover:text-red-500 transition">
        {title}
      </h2>

      {/* Movie Row */}
      <div className="flex overflow-x-scroll gap-4 pb-4">
        {movies.map((m) => (
          <div key={m.id} className="min-w-[160px] group">
            
            <img
              src={m.image?.medium}
              alt={m.name}
              onClick={() => setSelected(m)}
              className="rounded-lg cursor-pointer transition duration-300 group-hover:scale-110 group-hover:shadow-[0_0_20px_red]"
            />

            <p className="text-sm mt-1 opacity-80 group-hover:opacity-100">
              {m.name}
            </p>

          </div>
        ))}
      </div>

      {/* Modal Preview */}
      <Modal show={selected} onClose={() => setSelected(null)} />
    </div>
  );
}