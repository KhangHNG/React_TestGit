import {useEffect, useState} from "react";
import './Header.css'

const Header = () => {
    const [name, setName] = useState<string>('T2512E');
    const [email, setEmail] = useState<string>('');
    const [count, setCount] = useState<number>(0);
    const [text, setText] = useState<string>('');
    function demo(){
        setCount(count + 1);
    }

    useEffect( function() {
        document.title = text || 'Hello World!';
    }, [text])
    return (
        <>
            <header><h1>Welcome {name}</h1></header>
            <div>Email: {email}</div>
            <div>Count: {count}</div>
            <button onClick={demo}>Click me!</button>

            <div>
                <input type="text"
                       onChange={(e) => setText(e.target.value)}
                />
                <p>Giá trị hiện tại: {text}</p>
            </div>
        </>
    );
};

export default Header;