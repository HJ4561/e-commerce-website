// components/Stars.tsx
export default function Stars({ n }: { n: number }) {
  return (
    <span style={{ color: "#c4a45a", fontSize: ".72rem" }}>
      {"★".repeat(Math.floor(n))}
      {"☆".repeat(5 - Math.floor(n))}
    </span>
  );
}