function Payment({ bill, payOut, tip }) {
  return (
    <div>
      <h1>
        You pay ${payOut} (${`${bill === "" ? "0" : bill}`} + ${tip})
      </h1>
    </div>
  );
}

export default Payment;
