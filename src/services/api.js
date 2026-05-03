import axios from "axios";

export const fetchMovies = async () => {
  const res = await axios.get("https://api.tvmaze.com/shows");
  return res.data;
};

export const searchMovies = async (query) => {
  const res = await axios.get(
    `https://api.tvmaze.com/search/shows?q=${query}`
  );
  return res.data.map((item) => item.show);
};