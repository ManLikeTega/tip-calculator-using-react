function Bill({ bill, billUpdateHandler }) {
  return (
    <>
      <form>
        <h1>How much was the bill</h1>

        <input
          value={bill}
          onChange={(e) => billUpdateHandler(e.target.value)}
          type="text"
          className="block border-1 border-black bg-pink-100 px-1"
        />
      </form>
    </>
  );
}

export default Bill;
