import "./Header.css";

type Props = {
	onNavigate: (slug: string) => void;
	current: string;
  };

  export default function Header({ onNavigate, current }: Props) {
	return (
	  <header className="header">
		<nav>
		  <button
			disabled={current === "index"}
			onClick={() => onNavigate("index")}
		  >
			Home
		  </button>
		  <button
			disabled={current === "about"}
			onClick={() => onNavigate("about")}
		  >
			About
		  </button>
		  <button
			disabled={current === "contact"}
			onClick={() => onNavigate("contact")}
		  >
			Contact
		  </button>
		</nav>
	  </header>
	);
  }
