import { useState, useEffect } from "react";

function useFetch(url: string, trigger: number) {
  const [data, setData] = useState<{ id: string; url: string }[]>([]);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then(setData);
  }, [url, trigger]);

  return data;
}

export default function CatFetcher() {
  const [refresh, setRefresh] = useState(0);

  const gatos = useFetch(
    "https://api.thecatapi.com/v1/images/search?limit=3",
    refresh
  );

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>gatitos</h1>
        <p style={styles.subtitle}>meoww</p>

        <button style={styles.button} onClick={() => setRefresh((r) => r + 1)}>
          holaa
        </button>

        <div style={styles.grid}>
          {gatos.map((gato) => (
            <img key={gato.id} src={gato.url} style={styles.image} />
          ))}
        </div>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #fdf2e9 0%, #fce8f3 100%)",
    padding: "2rem 1rem",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
  },
  container: {
    maxWidth: 720,
    margin: "0 auto",
    padding: "2rem",
    textAlign: "center",
    background: "#fff",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },
  title: {
    fontSize: "2.2rem",
    marginBottom: "0.25rem",
    fontWeight: 800,
    color: "#d85a30",
  },
  subtitle: { fontSize: "0.95rem", color: "#888", marginBottom: "1.5rem" },
  button: {
    padding: "12px 24px",
    fontSize: "1rem",
    fontWeight: 600,
    borderRadius: "999px",
    border: "none",
    background: "linear-gradient(135deg, #f0997b, #d85a30)",
    color: "#fff",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(216,90,48,0.35)",
    marginBottom: "1.5rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "16px",
    marginTop: "1rem",
  },
  image: {
    width: "100%",
    height: "230px",
    objectFit: "cover",
    borderRadius: "16px",
    boxShadow: "0 6px 16px rgba(0,0,0,0.12)",
  },
};
