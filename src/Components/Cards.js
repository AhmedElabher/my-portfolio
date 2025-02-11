import image1 from "../Images/HTML.CSS.JPG";
import image2 from "../Images/HTML.CSS2.JPG";
import image3 from "../Images/HTML.CSS.JavaScript.JPG";
import image4 from "../Images/HTML.CSS.JavaScript2.JPG";
import image5 from "../Images/HTML.CSS.JavaScript3.JPG";
import image6 from "../Images/React.JPG";
import "../CSS/Cards.css";
import Navbar from "./Header";
function Cards() {
  return (
    <div className="cards">
      <Navbar />
      <div className="text">
        <h3>My Projects</h3>
      </div>
      <div className="cards-container">
        <div className="card1">
          <img
            src={image1}
            alt=""
            onClick={() => {
              window.open(
                "https://ahmedelabher.github.io/Project-one/",
                "_blank"
              );
            }}
          ></img>
          <p>Created By " HTML & CSS "</p>
        </div>
        <div className="card2">
          <img
            src={image2}
            alt=""
            onClick={() => {
              window.open("https://ahmedelabher.github.io/Kasper/", "_blank");
            }}
          ></img>
          <p>Created By " HTML & CSS "</p>
        </div>
        <div className="card3">
          <img
            src={image3}
            alt=""
            onClick={() => {
              window.open("https://ahmedelabher.github.io/Coffee/", "_blank");
            }}
          ></img>
          <p>Created By " HTML, CSS & JavaScript "</p>
        </div>
        <div className="card4">
          <img
            src={image4}
            alt=""
            onClick={() => {
              window.open(
                "https://ahmedelabher.github.io/Creative-Land/",
                "_blank"
              );
            }}
          ></img>
          <p>Created By " HTML, CSS & JavaScript "</p>
        </div>
        <div className="card5">
          <img
            src={image5}
            alt=""
            onClick={() => {
              window.open(
                "https://ahmedelabher.github.io/HTML-CSS-Java-Script---Project/",
                "_blank"
              );
            }}
          ></img>
          <p>Created By " HTML, CSS & JavaScript "</p>
        </div>
        <div className="card6">
          <img
            src={image6}
            alt=""
            onClick={() => {
              window.open(
                "https://ahmedelabher.github.io/e-commerce/",
                "_blank"
              );
            }}
          ></img>
          <p>Created By "React JS"</p>
        </div>
      </div>
    </div>
  );
}
export default Cards;
