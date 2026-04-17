import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./components/App/index.tsx";

import "./i18n/i18n.ts";

// biome-ignore lint/style/noNonNullAssertion: always available since root element is in index.html
createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
