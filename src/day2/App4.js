// 복습 4 --useState문제
import { useState } from "react";
function App(){
   
    let [stateNum, setNum] = useState(1);
    let decreaseNum = ()=>{
        if(stateNum > 0){
            setNum(stateNum-1);
        }
    }

    return<>
        {/*텍스트를 출력 -> 숫자변수가 5이상이면 '큰수' , 아니면 '작은수' 출력*/}
        <div>
            {stateNum > 5 ? "큰수" : "작은수"}
        </div>
        
        <hr></hr>
        <h3>{stateNum}</h3>
        {/* 숫자변수 - 버튼 클릭시 숫자 1씩 증가*/}
        <div>
            <button onClick={()=>{
                setNum(stateNum+1)
            }}>증가!</button>
        </div>
        {/* 숫자변수 - 버튼 클릭시 숫자 1씩 감소. 단, 0미만 x */}
        
        <div>
            <button onClick={decreaseNum}>감소</button>
        </div>
        
    </>
}

export default App;