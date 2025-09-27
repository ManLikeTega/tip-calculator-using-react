function ReviewPartner({ value, tipPartnerUpdateHandler }) {
  return (
    <div>
      <form>
        <h1>How did your partner like the service?</h1>

        <select
          value={value}
          onChange={(e) => tipPartnerUpdateHandler(e.target.value)}
          className="bg-pink-100 border-1 border-black"
        >
          <option value={1}>Dissatisfied (0%)</option>
          <option value={2}>It was okay(5%)</option>
          <option value={3}>It was good (10%)</option>
          <option value={4}>Absolutely amazing! (20%)</option>
        </select>
      </form>
    </div>
  );
}

export default ReviewPartner;
