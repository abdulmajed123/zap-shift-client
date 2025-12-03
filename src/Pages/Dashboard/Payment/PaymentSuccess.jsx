import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import useAxiosSequre from "../../../Hooks/useAxiosSequre";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const [paymentInfo, setPaymentInfo] = useState({});
  const axiosSequre = useAxiosSequre();
  const sessionId = searchParams.get("session_id");
  console.log(sessionId);
  useEffect(() => {
    if (sessionId) {
      axiosSequre
        .patch(`/payment-success?session_id=${sessionId}`)
        .then((res) => {
          console.log(res.data);
          setPaymentInfo({
            transactionId: res.data.transactionId,
            trackingId: res.data.trackingId,
          });
        });
    }
  }, [sessionId, axiosSequre]);
  return (
    <div>
      <h2 className="text-4xl">Payment Successful</h2>
      <p>Your transationId :{paymentInfo.transactionId}</p>
      <p>Your parcel tracking id:{paymentInfo.trackingId}</p>
    </div>
  );
};

export default PaymentSuccess;
