export default function Banner() {
  return (
    <div
      className="h-[70vh] text-white flex flex-col justify-end p-10 relative"
      style={{
        backgroundImage:
          "url('https://image.tmdb.org/t/p/original/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg')",
        backgroundSize: "cover",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>

      <div className="relative z-10">
        <h1 className="text-5xl font-bold mb-4">
          Unlimited Movies, TV Shows & More
        </h1>
      </div>
    </div>
  );
}