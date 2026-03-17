import React from 'react';

const InlineEvent = () => {
    const logMessage = (text) => {
        console.log(text);
    }

    return (
        <div>
            <button onClick={() => { logMessage("Hành động 1") }}>
                Nút 1
            </button>

            <button onClick={() => { logMessage("Hành động 2") }}>
                Nút 2
            </button>
        </div>
    );
}

export default InlineEvent;