import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Dashboard() {
  const [links, setLinks] = useState([]);
  const [form, setForm] = useState({ title: "", original_url: "" });

  const fetchLinks = async () => {
    const res = await API.get("/links");
    setLinks(res.data);
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  const create = async () => {
    await API.post("/links", form);
    setForm({ title: "", original_url: "" });
    fetchLinks();
  };

  const logout = () => {
    localStorage.removeItem("token");
    location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <button onClick={logout} className="bg-red-600 px-4 rounded">
          Logout
        </button>
      </div>

      <div className="bg-gray-900 p-4 rounded mb-6 flex gap-2">
        <input
          value={form.title}
          placeholder="Title"
          className="p-2 bg-gray-800 rounded w-1/4"
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          value={form.original_url}
          placeholder="URL"
          className="p-2 bg-gray-800 rounded w-2/4"
          onChange={(e) =>
            setForm({ ...form, original_url: e.target.value })
          }
        />
        <button
          onClick={create}
          className="bg-blue-600 px-4 rounded"
        >
          Create
        </button>
      </div>

      <div className="grid gap-4">
        {links.map((l) => (
          <div
            key={l.id}
            className="bg-gray-900 p-4 rounded flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">{l.title}</p>
              <a
                href={`http://localhost:5000/${l.short_code}`}
                target="_blank"
                className="text-blue-400"
              >
                {l.short_code}
              </a>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() =>
                  API.patch(`/links/${l.id}`).then(fetchLinks)
                }
                className="bg-yellow-500 px-3 rounded"
              >
                Toggle
              </button>

              <button
                onClick={() =>
                  API.delete(`/links/${l.id}`).then(fetchLinks)
                }
                className="bg-red-600 px-3 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}