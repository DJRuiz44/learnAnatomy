import AnatomyStudy from "../src/features/AnatomyStudy";
import Anatomy3D from "./features/Anatomy3D";
import muscles from "../src/muscles.json";

function App() {
  return (
    <div className="layout">
      <header>
        <p className="eyebrow">Learn Anatomy</p>
        </header>
        <AnatomyStudy />
    </div>
  );
}

export default App;