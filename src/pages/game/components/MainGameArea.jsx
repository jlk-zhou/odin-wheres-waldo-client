import PropTypes from "prop-types";
import React from "react"; 

function MainGameArea({ onClick }) {
  return (
    <div onClick={onClick}>
      Game
    </div>
  )
}

MainGameArea.propTypes = {
  onClick: PropTypes.func.isRequired,
};

export default MainGameArea; 