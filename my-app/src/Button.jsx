import { useState } from 'react'
function Button({ count, handleButtonClick }) {
    return (
        <>
        <button
          type="button"
          className="counter"
          onClick={handleButtonClick}
        >
          Count is {count}
        </button>
        </>
    )
}

export default Button