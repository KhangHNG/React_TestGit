import React from 'react';

const AlertButton = () => {
    const handleClick = () => {
        alert("Nút đã được nhấn!");
    }

    return (
        <button onClick={handleClick}>Click Me</button>
    );
}

export default AlertButton;