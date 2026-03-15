import { useState } from "react";

function MyComponent() {

//Arrays using useState
  const [name, setName] = useState("Guest");
  const [Rno, setRno] = useState();
  const [comment, setComment] = useState("");
  const [paymentMode, setPaymentMode] = useState();
  const [deliveryApp, setdeliveryApp] = useState("Flipkart");

  const changeName = (event) => {
    setName(event.target.value)
  }
  const chnageRno = (event) => {
    setRno(event.target.value)
  }

  const changeComment = (event) => {
    setComment(event.target.value)
  }

  const makePayment = (event) => {
    setPaymentMode(event.target.value);
  }

  const chnagedeliveryApp = (event) => {
    setdeliveryApp(event.target.value);
  }

//Return the results with logic
  return(
    <>
      <input type="text" value={name} onChange={changeName}/>
      <p>Name: {name}</p>

      <input type="number" value={Rno} onChange={chnageRno} />
      <p>Rule Number: {Rno}</p>

{/* textare example */}
      <textarea placeholder="Comment here" name="comment" value={comment} onChange={changeComment} />
      <p>Comment: {comment}</p>

{/* /**select example */ }
      <select value={paymentMode} onChange={makePayment} name="" id="" >
          <option value="">Choose payment</option>
          <option value="Visa">Visa</option>
          <option value="Rupay">Rupay</option>
          <option value="UPI">UPI</option>

      </select>
    <p>Payment: {paymentMode}</p>

{/* label example */ }
    <label htmlFor="">
      <input type="radio" name="app" value="Flipkart" checked={deliveryApp==="Flipkart"} onChange={chnagedeliveryApp}/>Flipkart
    </label>

      <br />

    <label htmlFor="">
      <input type="radio" name="app" value="Amazon" checked ={deliveryApp ==="Amazon"} onChange={chnagedeliveryApp}/>Amazon
      <p>App: {deliveryApp} </p>
    </label>
    </>
  )
}

export default MyComponent;