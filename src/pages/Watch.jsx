import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Watch() {
  const { id } = useParams();
  const [show, setShow] = useState(null);

  useEffect(() => {
    axios.get(`https://api.tvmaze.com/shows/${id}`)
      .then((res) => setShow(res.data));
  }, [id]);

  if (!show) return <p className="text-white">Loading...</p>;

  return (
    <div className="bg-black min-h-screen text-white flex flex-col items-center justify-center p-6">

      {/* Title */}
      <h1 className="text-3xl font-bold mb-4">{show.name}</h1>

      {/* Image */}
      <img
        src={show.image?.original}
        className="rounded-lg mb-4 w-[300px]"
      />

      {/* Summary */}
      <p
        className="max-w-xl text-center text-gray-300 mb-6"
        dangerouslySetInnerHTML={{ __html: show.summary }}
      ></p>

      {/* Buttons */}
      <div className="flex gap-4">

        {/* Official Site */}
        {show.officialSite && (
          <a
            href={show.officialSite}
            target="_blank"
            rel="noreferrer"
            className="bg-red-600 px-6 py-2 rounded hover:bg-red-700"
          >
            ▶ Watch on Official Site
          </a>
        )}

        {/* Fallback Link */}
        {!show.officialSite && (
          <a
            href={show.url}
            target="_blank"
            rel="noreferrer"
            className="bg-gray-700 px-6 py-2 rounded hover:bg-gray-600"
          >
            View Details
          </a>
        )}

      </div>
    </div>
  );
}