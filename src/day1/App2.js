import '../App.css';

function UserList(props) {
    console.log(props.list)
    return <>
        <table>
            <tr>
                <td>아이디</td>
                <td>이름</td>
                <td>나이</td>
                <td>주소</td>
            </tr>
            {props.list.map(item => {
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

function App() {
    let list = [
        { userId: 'user01', userName: '홍길동', age: 30, addr: '인천' },
        { userId: 'user02', userName: '홍길길', age: 40, addr: '부천' },
        { userId: 'user03', userName: '홍동동', age: 50, addr: '대천' }
    ]

    return <>
        <UserList list={list}></UserList>
    </>
}

export default App;
