import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import TextType from "./TextType";
import Cards from "./Cards";
import Card from "./Card";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
	<React.StrictMode>
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/TextType" element={<TextType />} />
				<Route path="/Cards" element={<Cards />} />
				<Route path="/Card" element={<Card />} />
			</Routes>
		</BrowserRouter>
	</React.StrictMode>
);
