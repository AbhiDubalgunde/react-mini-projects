function Button() {

    const imageHandler = (e) => {
        e.target.style.display = "none";
        
    }

    return(<img onDoubleClick={(e) => imageHandler(e)} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFYJFaaQR0m4En_65pJy7mRXleuFMpcNTxgA&s"></img>)
}

export default Button;