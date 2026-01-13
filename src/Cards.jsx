import { useState } from "react";
import Card from "./Card";
import Aos from "aos";
import "aos/dist/aos.css";

export default function Cards() {
	Aos.init();
	const [items, setItems] = useState(
		[
			{ id: 1, image: "/image/r1.jpeg", stat: "" },
			{ id: 1, image: "/image/r1.jpeg", stat: "" },
			{ id: 2, image: "/image/r2.jpeg", stat: "" },
			{ id: 2, image: "/image/r2.jpeg", stat: "" },
			{ id: 3, image: "/image/r3.jpeg", stat: "" },
			{ id: 3, image: "/image/r3.jpeg", stat: "" },
			{ id: 4, image: "/image/r4.jpeg", stat: "" },
			{ id: 4, image: "/image/r4.jpeg", stat: "" },
			{ id: 5, image: "/image/r5.jpeg", stat: "" },
			{ id: 5, image: "/image/r5.jpeg", stat: "" },
			{ id: 6, image: "/image/r6.jpeg", stat: "" },
			{ id: 6, image: "/image/r6.jpeg", stat: "" },
			{ id: 7, image: "/image/r10.jpeg", stat: "" },
			{ id: 7, image: "/image/r10.jpeg", stat: "" },
			{ id: 8, image: "/image/r9.jpeg", stat: "" },
			{ id: 8, image: "/image/r9.jpeg", stat: "" },
		].sort(() => Math.random() - 0.5)
	);

	const [prev, setPrev] = useState(-1);

	function check(current) {
		if (items[current].id == items[prev].id) {
			items[current].stat = "current";
			items[prev].stat = "current";
			setItems([...items]);
			setPrev(-1);
		} else {
			items[current].stat = "wrong";
			items[prev].stat = "wrong";
			setItems([...items]);
			setTimeout(() => {
				items[current].stat = "";
				items[prev].stat = "";
				setItems([...items]);
				setPrev(-1);
			}, 1000);
		}
	}

	function handleClick(id) {
		items[id].stat = "active";
		setItems([...items]);
		if (prev === -1) {
			setPrev(id);
		} else {
			check(id);
		}
	}
	return (
		<div>
			<div className="container">
				{items.map((item, index) => (
					<Card key={index} item={item} id={index} handleClick={handleClick} />
				))}
			</div>
		</div>
	);
}
