
import './App.css';
import Header from './component/Header';
import Main from './component/Main';
import Footer from './component/Footer';

function 실습1() {
  return <>
    <Header title="헤더!" subTitle="HaHa"></Header>
    <Header title="zzzzzzzzzz"></Header>
    <Header title="react!"></Header>
    <Main></Main>
    <Footer footer="푸터!"></Footer>
  </>
    ;

}

function 실습2() {
  let userList = [
    { userId: 'user01', userName: '홍길동', age: 30, addr: '인천' },
    { userId: 'user02', userName: '홍길길', age: 40, addr: '부천' },
    { userId: 'user03', userName: '홍동동', age: 50, addr: '대천' }
  ]
  let newList = userList.map(item => {
    return <li ket={item.userId}>{item.userName}</li>;
  })
  console.log(newList);

  return <>

    <ol>
      {newList}
    </ol>
    <ol>
      {userList.map(item => {
        return <li ket={item.userId}>{item.userName}</li>
      })}
    </ol>
  </>
  console.log(newList);
  return <>
   
  </>
    ;

}


function App() {
  let userList = [
    { userId: 'user01', userName: '홍길동', age: 30, addr: '인천' },
    { userId: 'user02', userName: '홍길길', age: 40, addr: '부천' },
    { userId: 'user03', userName: '홍동동', age: 50, addr: '대천' }
  ]
   let newList = userList.map(item => {
    return <li key={item.userId}>{item.userName}</li>;
  })
  return <>
   <table>
      <tr>
        <td>아이디</td>
        <td>이름</td>
        <td>나이</td>
        <td>주소</td>
      </tr>
      {userList.map(item => {
        return <tr key={item.userId}>
          <td>{item.userId}</td>
          <td>{item.userName}</td>
          <td>{item.age}</td>
          <td>{item.addr}</td>
        
        </tr>
      })}
    
    </table> 
  </>
}

export default App;
