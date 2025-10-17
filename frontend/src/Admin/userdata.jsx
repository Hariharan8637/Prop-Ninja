import React, { useEffect, useState } from "react";

export default function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("http://localhost:5000/admin/users");
        const data = await res.json();
        if (data.success) {
          setUsers(data.data);
        } else {
          setError("Failed to fetch users");
        }
      } catch (err) {
        console.error(err);
        setError("Error connecting to server");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-purple-950 to-purple-900 text-white">
        <p className="animate-pulse text-xl">Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-purple-950 to-purple-900 text-white">
        <p className="text-red-400">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-950 to-purple-900 text-white p-6">
      <h1 className="text-4xl font-bold text-pink-400 mb-6 text-center">
        🛡 Admin Panel
      </h1>

      <div className="overflow-x-auto rounded-2xl shadow-lg border border-purple-700">
        <table className="w-full table-auto border-collapse">
          <thead className="bg-purple-800/80 text-sm uppercase text-gray-300">
            <tr>
              <th className="border border-purple-700 px-3 py-2">ID</th>
              <th className="border border-purple-700 px-3 py-2">Name</th>
              <th className="border border-purple-700 px-3 py-2">Email</th>
              <th className="border border-purple-700 px-3 py-2">Phone</th>
              <th className="border border-purple-700 px-3 py-2">Location</th>
              <th className="border border-purple-700 px-3 py-2">Step1: Course</th>
              <th className="border border-purple-700 px-3 py-2">Step2: Territory</th>
              <th className="border border-purple-700 px-3 py-2">Step3: Experience</th>
              <th className="border border-purple-700 px-3 py-2">Step4: Property</th>
              <th className="border border-purple-700 px-3 py-2">Step5: Challenges</th>
              <th className="border border-purple-700 px-3 py-2">Interests</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u, idx) => (
              <tr
                key={`${u.user_id}-${idx}`}
                className="odd:bg-purple-900/60 even:bg-purple-900/40 hover:bg-purple-800/40 transition"
              >
                <td className="border border-purple-700 px-2 py-1 text-center font-semibold text-gray-300">
                  {u.user_id}
                </td>
                <td className="border border-purple-700 px-2 py-1">{u.name || "—"}</td>
                <td className="border border-purple-700 px-2 py-1">{u.email || "—"}</td>
                <td className="border border-purple-700 px-2 py-1">{u.phone || "—"}</td>
                <td className="border border-purple-700 px-2 py-1">{u.location || "—"}</td>

                {/* Step 1 */}
                <td className="border border-purple-700 px-2 py-1 text-center">
                  {u.scourse || "—"}
                </td>

                {/* Step 2 */}
                <td className="border border-purple-700 px-2 py-1">
                  {[u.city, u.state, u.country].filter(Boolean).join(", ")}
                  {u.territory_type && ` (${u.territory_type})`}
                  {u.custom && <div className="text-xs text-gray-400 mt-1">Custom: {u.custom}</div>}
                </td>

                {/* Step 3 */}
                <td className="border border-purple-700 px-2 py-1 text-center">
                  {u.years_experience
                    ? `${u.years_experience} yrs`
                    : "—"}{" "}
                  {u.rating && <span className="text-sm text-gray-400">⭐ {u.rating}</span>}
                </td>

                {/* Step 4 */}
                <td className="border border-purple-700 px-2 py-1 text-sm">
                  {u.property && Array.isArray(u.property)
                    ? u.property.join(", ")
                    : typeof u.property === "object"
                    ? Object.entries(u.property)
                        .map(([k, v]) => `${k}: ${v}`)
                        .join(", ")
                    : u.property || "N/A"}
                </td>

                {/* Step 5 */}
                <td className="border border-purple-700 px-2 py-1 text-sm">
                  {u.common_challenges && Array.isArray(u.common_challenges)
                    ? u.common_challenges.join(", ")
                    : typeof u.common_challenges === "object"
                    ? Object.entries(u.common_challenges)
                        .map(([k, v]) => `${k}: ${v}`)
                        .join(", ")
                    : u.common_challenges || "N/A"}
                  <br />
                  <span className="text-xs text-gray-400">
                    Custom: {u.custom_challenges || "N/A"}
                  </span>
                </td>

                {/* Interests */}
                <td className="border border-purple-700 px-2 py-1 text-center">
                  <div className="flex flex-col items-center gap-1">
                    {u.address === 1 && (
                      <span className="bg-green-700 px-2 py-0.5 rounded text-xs">
                        🏠 Address
                      </span>
                    )}
                    {u.print === 1 && (
                      <span className="bg-blue-700 px-2 py-0.5 rounded text-xs">
                        🖨 Print
                      </span>
                    )}
                    {u.address === 0 && u.print === 0 && (
                      <span className="text-gray-500 text-xs">None</span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}