function Button({ onClick }) {
  return (
    <>
      <button
        onClick={() => onClick()}
        className="bg-pink-200 w-fit py-1 px-2 rounded active:bg-pink-300 border-1 border-black capitalize"
      >
        reset
      </button>
    </>
  );
}

export default Button;
