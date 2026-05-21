import { useState } from "react";
/*1.최초 화면은 버튼만 출력
2.'과목 추가' 버튼 클릭 시 'SubjectAdd'컴포넌트 출력
3.input 3개의 값 입력 받아서 '추가' 버튼 클릭시 리스트에 추가

기타.props.컴포넌트 등 원하는 코드 모두 필요에 따라 수정하셈*/ 

function App(){
    let [name, setName] = useState();
    return <>
        <div>{name}</div>
        <div>
            <input value={name} onChange={(e)=>{
                setName(e.target.value);
            }}></input>
        </div>
    </>
}
export default App;