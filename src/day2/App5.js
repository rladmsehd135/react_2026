import { useState } from "react"


function A(props){return <h3>A컴포넌트!</h3>}
function B(props){return <h3>B컴포넌트!</h3>}
function C(props){return <h3>C컴포넌트!</h3>}

function App(){
    let [menu, setMenu] = useState("clear");
    return <>
    {menu == "A" ? <A></A> : menu == "B" ? <B></B> : menu == "C" ? <C></C> : null}
   {/* {menu === "A" && <A />}
   {menu === "B" && <B />}
   {menu === "C" && <C />} */}
   <hr></hr>
    <button onClick={()=>{
        setMenu("A")
    }}>A컴포넌트 호출</button>
    <button onClick={()=>{
        setMenu("B")
    }}>B컴포넌트 호출</button>
    <button onClick={()=>{
        setMenu("C")
    }}>C컴포넌트 호출</button>
    <button onClick={()=>{
        setMenu("clear")
    }}>클리어</button>
    </>
}


export default App;