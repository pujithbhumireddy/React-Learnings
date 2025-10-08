// import PropTypes from "prop-types";

function CardTwo(props) {
  return (
    // <div className="student">
    //   <p> Name : {props.name}</p>
    //   <p> Age:{props.age}</p>
    //   <p>Student:{props.isStudent ? "Yes" : "No"}</p>
    //   </div>

    <div className="cardtwo">
      <img src={props.img} alt="no_image" />
      <h2>{props.name}</h2>
      <p>{props.para}</p>
    </div>
  );
}

// proptype restricts that only specified data type should be entered
// CardTwo.propTypes = {
//   name: PropTypes.string,
//   age: PropTypes.number,
//   isStudent: PropTypes.bool,
// };

// defaultporps are used to assign values even though they are not present like kind of default values\

// CardTwo.defaultProps = {
//   name: "guest",
//   age: 0,
//   isStudent: false,
// };
export default CardTwo;
