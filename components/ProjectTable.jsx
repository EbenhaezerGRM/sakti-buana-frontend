"use client";
import { useEffect, useState } from "react";
import { featuredClients } from "../lib/clients";
import { Search } from "lucide-react";
import { projects } from "../lib/projects";
export default function ProjectTable() {
  const [query, setQuery] = useState("");
  useEffect(() => {
    function syncClient() {
      const client = featuredClients.find(
        ([id]) => location.hash === "#klien-" + id,
      );
      setQuery(client?.[1] ?? "");
    }
    syncClient();
    window.addEventListener("hashchange", syncClient);
    return () => window.removeEventListener("hashchange", syncClient);
  }, []);

  function changeQuery(event) {
    if (location.hash.startsWith("#klien-")) {
      history.replaceState(
        history.state,
        "",
        location.pathname + location.search,
      );
    }
    setQuery(event.target.value);
  }
  const filtered = projects.filter((row) =>
    row.join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="wrap projects">
      <div className="lookup">
        <label>
          <Search />
          <input
            type="search"
            aria-label="Cari proyek"
            placeholder="Cari klien, kota, atau pekerjaan"
            value={query}
            onChange={changeQuery}
          />
        </label>
        <strong role="status">
          {filtered.length} dari {projects.length} pekerjaan
        </strong>
      </div>
      <div
        className="tablebox"
        role="region"
        aria-label="Tabel proyek menurut klien"
        tabIndex={0}
      >
        <table>
          <thead>
            <tr>
              <th scope="col">No.</th>
              <th scope="col">Klien</th>
              <th scope="col">Lokasi</th>
              <th scope="col">Lingkup Pekerjaan</th>
            </tr>
          </thead>
          <tbody>
            {!filtered.length && (
              <tr>
                <td colSpan={4}>Tidak ada hasil. Coba kata kunci lain.</td>
              </tr>
            )}
            {filtered.map(([name, city, task], i) => (
              <tr key={name + task}>
                <td>{String(i + 1).padStart(2, "0")}</td>
                <th scope="row">
                  {name}
                  <span className="mobile-location">{city}</span>
                </th>
                <td className="project-location">{city}</td>
                <td className="project-task" data-label="Lingkup pekerjaan">
                  {task}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
