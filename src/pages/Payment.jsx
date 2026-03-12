function Payment(){

 const handlePayment = ()=>{
  alert("Payment Successful");
 }

 return(
  <div>

   <h2>Payment Gateway</h2>

   <button onClick={handlePayment}>
    Pay Now
   </button>

  </div>
 )

}

export default Payment;