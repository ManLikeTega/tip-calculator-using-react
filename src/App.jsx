import { useState } from "react";
import Bill from "./components/Bill";
import Button from "./components/Button";
import Payment from "./components/Payment";
import ReviewPartner from "./components/ReviewPartner";
import ReviewUser from "./components/ReviewUser";

function App() {
  const [bill, setBill] = useState("");
  const [tipUser, setTipUser] = useState(0);
  const [tipPartner, setTipPartner] = useState(0);
  const [valueUser, setValueUser] = useState(1);
  const [valuePartner, setValuePartner] = useState(1);

  const billUpdateHandler = (i) => {
    setBill(i);
  };

  const tipUserUpdateHandler = (i) => {
    setValueUser(Number(i));

    let percent = 0;

    if (Number(i) === 2) percent = 5;
    if (Number(i) === 3) percent = 10;
    if (Number(i) === 4) percent = 20;

    const userReview = (Number(bill) * percent) / 100;
    setTipUser(userReview);
  };

  const tipPartnerUpdateHandler = (i) => {
    setValuePartner(Number(i));

    let percent = 0;

    if (Number(i) === 2) percent = 5;
    if (Number(i) === 3) percent = 10;
    if (Number(i) === 4) percent = 20;

    const partnerReview = (Number(bill) * percent) / 100;
    setTipPartner(partnerReview);
  };

  const tip = Math.round(tipUser + tipPartner);

  const payOut = Number(bill) + tip;

  const resetPayoutHandler = () => {
    setBill("");
    setTipUser(0);
    setTipPartner(0);
    setValueUser(1);
    setValuePartner(1);
  };

  return (
    <div className="bg-pink-50 p-10 rounded flex flex-col gap-3">
      <Bill bill={bill} billUpdateHandler={billUpdateHandler} />

      <ReviewUser
        value={valueUser}
        tipUserUpdateHandler={tipUserUpdateHandler}
      />

      <ReviewPartner
        value={valuePartner}
        tipPartnerUpdateHandler={tipPartnerUpdateHandler}
      />

      <Payment payOut={payOut} bill={bill} tip={tip} />

      <Button onClick={resetPayoutHandler} />
    </div>
  );
}

export default App;
