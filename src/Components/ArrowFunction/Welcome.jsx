import React from 'react';

const Welcome = () => {
    const getMessage = (name)  =>{
        return "Xin chào, " + name + "!";
    }

    return (
        <h2>{getMessage("Sinh viên")}</h2>
    );
}

export default Welcome;