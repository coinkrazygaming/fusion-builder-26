import "./global.css";
import { createRoot } from "react-dom/client";

const App = () => <div style={{color: 'red'}}>TEST</div>;

createRoot(document.getElementById("root")!).render(<App />);
