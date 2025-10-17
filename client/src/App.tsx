import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { getPageHTML } from "./api";
import Content from "./Content";

function App() {
  const [content, setContent] = useState("<h2>Loading...</h2>");
  const [current, setCurrent] = useState("index");

  const loadPage = async (slug: string) => {
    const html = await getPageHTML(slug);
    setContent(html);
    setCurrent(slug);
  };

  useEffect(() => {
    loadPage("index");
  }, []);

  return (
    <div className="app">
      <Header onNavigate={loadPage} current={current} />
        <Content html={content} />
      <Footer />
    </div>
  );
}

export default App;
