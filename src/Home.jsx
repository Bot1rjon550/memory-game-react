import { useState, useEffect, Fragment } from "react";
import { useNavigate } from "react-router-dom";
import React from "react";
import "./index.css";
import Cards from "./Cards";
import Aos from "aos";
import "aos/dist/aos.css";

export default function Home() {
	return (
		<div>
			<h1>Memory Game</h1>
			<Cards />
		</div>
	);
}
