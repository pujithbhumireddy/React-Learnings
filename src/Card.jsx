import profilePic from "./assets/profile.png";

function Card() {
  return (
    <div className="card">
      <img className="card-image" src={profilePic} alt="card_image" />
      <h2 className="card-title">bro code</h2>
      <p className="card-text">
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
      </p>
    </div>
  );
}

export default Card;
