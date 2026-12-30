import { registerRootComponent } from "expo";

// Uniwind compiles this file and everything it imports. Without this import
// no class resolves.
import "./src/global.css";
import { App } from "./src/App";

registerRootComponent(App);
