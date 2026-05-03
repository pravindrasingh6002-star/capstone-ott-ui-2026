import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  return (
    <div className="h-screen bg-black flex flex-col items-center justify-center text-white">
      <h1 className="text-3xl mb-6">Who's watching?</h1>

      <div
        onClick={() => navigate("/home")}
        className="cursor-pointer text-center"
      >
        <img
          src="https://i.pravatar.cc/100"
          className="rounded-lg hover:scale-110 transition"
        />
        <p className="mt-2">User</p>
      </div>
    </div>
  );
}