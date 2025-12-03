import React from "react";
import { useForm, useWatch } from "react-hook-form";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";
import useAxiosSequre from "../../Hooks/useAxiosSequre";
import useAuth from "../../Hooks/useAuth";

const SendParcel = () => {
  const {
    register,
    control,
    handleSubmit,
    // formState: { errors },
  } = useForm();

  const { user } = useAuth();

  const axiosSequre = useAxiosSequre();
  const navigate = useNavigate();

  const servicCenters = useLoaderData();
  const regionDuplicate = servicCenters.map((c) => c.region);
  const regions = [...new Set(regionDuplicate)];
  //explore useMemo useCallback
  const senderRegion = useWatch({ control, name: "senderRegion" });
  const receiverRegion = useWatch({ control, name: "receiverRegion" });
  // console.log(regions);
  // console.log(regionDuplicate);
  // console.log(servicCenters);

  const districtByRegion = (region) => {
    const regionDistricts = servicCenters.filter((c) => c.region === region);
    const districts = regionDistricts.map((d) => d.district);
    return districts;
  };

  const handleSendParcel = (data) => {
    console.log(data);
    const isDocument = data.parcelType === "document";
    const isSameDistrict = data.senderDistrict === data.receiverDistrict;
    const parcelWeight = parseFloat(data.parcelWeight);

    let cost = 0;
    if (isDocument) {
      cost = isSameDistrict ? 60 : 80;
    } else {
      if (parcelWeight < 3) {
        cost = isSameDistrict ? 110 : 150;
      } else {
        const minCharge = isSameDistrict ? 110 : 150;
        const extraWeight = parcelWeight - 3;
        const extraCharge = isSameDistrict
          ? extraWeight * 40
          : extraWeight * 40 + 40;
        cost = minCharge + extraCharge;
      }
    }
    // console.log("cost", cost);
    data.cost = cost;
    Swal.fire({
      title: "Agree with the cost?",
      text: `You will be charged ${cost}taka`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Confirm and Payment Continue",
    }).then((result) => {
      if (result.isConfirmed) {
        // sava the parcel info to the database

        axiosSequre.post("/parcels", data).then((res) => {
          console.log("after saving parcel", res.data);
          if (res.data.insertedId) {
            navigate("/dashboard/my-parcels");
            Swal.fire({
              position: "top-end",
              icon: "success",
              title: "Parcel has create.Please Pay",
              showConfirmButton: false,
              timer: 2500,
            });
          }
        });
      }
    });
  };
  return (
    <div>
      <h3 className="text-4xl font-bold text-primary">Send A Parcel</h3>
      <form onSubmit={handleSubmit(handleSendParcel)} className="mt-12 p-4">
        {/* Parcel type */}
        <div>
          <label className="label  mr-3">
            {" "}
            <input
              type="radio"
              {...register("parcelType")}
              value="document"
              className="radio"
              defaultChecked
            />
            Document
          </label>
          <label className="label">
            {" "}
            <input
              type="radio"
              {...register("parcelType")}
              value="not-document"
              className="radio"
              defaultChecked
            />
            Not-Document
          </label>
        </div>
        {/* product info:name ,weight */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-15 my-5">
          <fieldset className="fieldset">
            <label className="label">Parcel name</label>
            <input
              type="text"
              {...register("parcelName")}
              className="input w-full"
              placeholder="Parcel Name"
            />
          </fieldset>
          <fieldset className="fieldset">
            <label className="label">Parcel Weight (KG)</label>
            <input
              type="text"
              {...register("parcelWeight")}
              className="input w-full"
              placeholder="Parcel Weight "
            />
          </fieldset>
        </div>
        {/* two column */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-15">
          {/* sender info */}
          <div>
            <fieldset className="fieldset">
              <h3 className="text-2xl font-bold text-primary">
                Sender Details
              </h3>
              {/* sender name */}
              <label className="label">Sender Name</label>
              <input
                type="text"
                defaultValue={user?.displayName}
                {...register("senderName")}
                className="input w-full"
                placeholder="Sender Name"
              />
              {/* sender email */}
              <label className="label mt-3">Sender Email</label>
              <input
                type="text"
                defaultValue={user?.email}
                {...register("senderEmail")}
                className="input w-full"
                placeholder="Sender Email"
              />
              {/* sender region */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Sender Regions</legend>
                <select
                  {...register("senderRegion")}
                  defaultValue="Pick a region"
                  className="select  w-full"
                >
                  <option disabled={true}>Pick a Region</option>

                  {regions.map((r, index) => (
                    <option key={index} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </fieldset>

              {/* sender district */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Sender Districts</legend>
                <select
                  {...register("senderDistrict")}
                  defaultValue="Pick a District"
                  className="select  w-full"
                >
                  <option disabled={true}>Pick a District</option>

                  {districtByRegion(senderRegion).map((r, index) => (
                    <option key={index} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </fieldset>

              {/* sender address */}
              <label className="label mt-3">Sender Address</label>
              <input
                type="text"
                {...register("senderAddress")}
                className="input w-full"
                placeholder="Sender Address"
              />
            </fieldset>
          </div>
          {/* receiver info */}
          <div>
            <fieldset className="fieldset">
              <h3 className="text-2xl font-bold text-primary">
                Receiver Details
              </h3>
              {/* receiver name */}
              <label className="label">Receiver Name</label>
              <input
                type="text"
                {...register("receiverName")}
                className="input w-full"
                placeholder="Receiver  Name"
              />
              {/* receiver email */}
              <label className="label mt-3">Receiver Email</label>
              <input
                type="text"
                {...register("receiverEmail")}
                className="input w-full"
                placeholder="Receiver  Email"
              />

              {/* Receiver region */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Receiver Regions</legend>
                <select
                  {...register("receiverRegion")}
                  defaultValue="Pick a region"
                  className="select  w-full"
                >
                  <option disabled={true}>Pick a Region</option>

                  {regions.map((r, index) => (
                    <option key={index} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </fieldset>

              {/* Receiver District */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Receiver District</legend>
                <select
                  {...register("receiverDistrict")}
                  defaultValue="Pick a district"
                  className="select  w-full"
                >
                  <option disabled={true}>Pick a District</option>

                  {districtByRegion(receiverRegion).map((d, index) => (
                    <option key={index} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </fieldset>

              {/* receiver address */}
              <label className="label mt-3">Receiver Address</label>
              <input
                type="text"
                {...register("receiverAddress")}
                className="input w-full"
                placeholder="Receiver  Address"
              />
            </fieldset>
          </div>
        </div>
        <input
          type="submit"
          className="btn btn-secondary text-black"
          value="send parcel"
        />
      </form>
    </div>
  );
};

export default SendParcel;
