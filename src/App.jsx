import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Find copies of your portraits</h1>
      <p>Portrait photographers can check where their subjects' images are reused without permission.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Subjects' consent applies to searching, too.</small></p>
    </main>
  );
}
