import imges from "./download.png";
import "./App.css";

export default function Home() {
  return (
    <>
      <div className="contenar_home" >
        <h1>Welcome to My Website ❤️</h1>
        <p>This is the home page of my project. Explore and enjoy!</p>
        <img src={imges} alt=" no show pictures" className="img_home"  />
        <br />
        <button className="btn_home"
        
        >
          Learn More
        </button>
      </div>
    </>
  );
}
