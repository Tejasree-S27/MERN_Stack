import { useState , useEffect} from "react";
import Parent from "./Parent.jsx";
import UserContext from "./UserContext.jsx";
import "./Count.css";

function Count() {
    const [count, setCount] = useState(0);
    const [Mobile , BuyMobile] = useState("Oppfalseo");
    const [Lunch , FinishLunch] = useState("");
    useEffect(
        ()=>{
            document.title='Count : ${count}';
        },[count]
    )
    return (
    <>
    <h1 className="count">Count: {count}</h1>
    <div className="counting">
    <button onClick={() => setCount(count + 1)}>+1</button>
    <button onClick={() => setCount(count - 1)}>-1</button>
    </div>
    <h2>Phone:{Mobile ? "Andriod":"iPhone"}</h2>
    <button onClick={() => BuyMobile(!Mobile)}>Change</button>
    <div>
        <h2> I ate my {Lunch} for Lunch</h2>
        <input type="text" placeholder="Lunch Name" value={Lunch} onChange={(e) => FinishLunch(e.target.value)}/>
    </div>
    
    <UserContext.Provider value="Teju">
            <Parent />
        </UserContext.Provider>
    
    </>
    );
}

export default Count;