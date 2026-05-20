function SubjectArray(props){
    return <>
        <h2>
            <a id="1234" href="/" onClick={(e)=>{
                e.preventDefault();
                props.onOutputText();
            }}>{props.title}</a>
        </h2>

    </>
}