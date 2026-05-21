//복습 1 - 컴포넌트

function Text(props){
    return<>
        <div style={{color : props.color, }}>안녕하세요</div>
    </>
}

function App(){
    return<>
        <Text txt="안녕하세요" color="blue" onPrint={()=>{
            alert("안녕?");
        }}></Text> {/*안녕하세요(10줄)*/}
       <Text txt="하세요" color="orange" onPrint={()=>{
            window.confirm("확인 or 취소");
        }}></Text> {/*안녕하세요(10줄)*/}
        <Text txt="안녕하세요" color="purple" onPrint={()=>{
            prompt("숫자 입력 :");
        }}></Text> {/*안녕하세요(10줄)*/}
    </>

}

export default App;