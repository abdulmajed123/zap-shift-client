import React from "react";
import { useParams } from "react-router";
import useAxiosSequre from "../../../Hooks/useAxiosSequre";
import { useQuery } from "@tanstack/react-query";

const Payment = () => {
  const { parcelId } = useParams();
  const axiosSequre = useAxiosSequre();
  const { isLoading, data: parcel } = useQuery({
    queryKey: ["parcels", parcelId],
    queryFn: async () => {
      const res = await axiosSequre.get(`/parcels/${parcelId}`);
      return res.data;
    },
  });

  if (isLoading) {
    return <span className="loading loading-dots loading-xl "></span>;
  }

  const handlePayment = async () => {
    const paymentInfo = {
      cost: parcel.cost,
      parcelId: parcel.parcelId,
      senderEmail: parcel.senderEmail,
      parcelName: parcel.parcelName,
    };

    const res = await axiosSequre.post("/create-checkout-session", paymentInfo);
    console.log(res.data);
    window.location.href = res.data.url;
  };

  return (
    <div>
      <h2>
        Please Pay ${parcel.cost} for: {parcel.parcelName}
      </h2>
      <button onClick={handlePayment} className="btn btn-secondary text-black">
        Pay
      </button>
    </div>
  );
};

export default Payment;
