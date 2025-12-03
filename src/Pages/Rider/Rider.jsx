import React from "react";
import { useForm, useWatch } from "react-hook-form";
import useAuth from "../../Hooks/useAuth";
import useAxiosSequre from "../../Hooks/useAxiosSequre";
import { useLoaderData } from "react-router";
import agentPending from "../../assets/agent-pending.png";
import Swal from "sweetalert2";

const Rider = () => {
  const { user } = useAuth();
  const axiosSequre = useAxiosSequre();
  const {
    register,
    control,
    handleSubmit,
    // formState: { errors },
  } = useForm();

  const servicCenters = useLoaderData();
  const regionDuplicate = servicCenters.map((c) => c.region);
  const regions = [...new Set(regionDuplicate)];
  //explore useMemo useCallback
  const riderRegion = useWatch({ control, name: "region" });

  const districtByRegion = (region) => {
    const regionDistricts = servicCenters.filter((c) => c.region === region);
    const districts = regionDistricts.map((d) => d.district);
    return districts;
  };

  const handleRiderApplication = (data) => {
    // console.log(data);
    axiosSequre.post("/riders", data).then((res) => {
      if (res.data.insertedId) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Your application has been submitted.Please wait for 30 days ",
          showConfirmButton: false,
          timer: 2500,
        });
      }
    });
  };
  return (
    <div>
      <h3 className="text-3xl font-bold text-primary">Be a Rider</h3>
      <p className="text-primary max-w-2xl">
        Enjoy fast, reliable parcel delivery with real-time tracking and
        zerohassle. From personal packages to business shipments — we deliver
        ontime, every time.
      </p>
      <div className="flex justify-center items-center gap-5">
        <div className="flex-1">
          {" "}
          <form
            onSubmit={handleSubmit(handleRiderApplication)}
            className="mt-12 p-4"
          >
            {/*  */}
            <h3 className="text-2xl font-bold text-primary">
              Tell us about yourself
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-15">
              {/* sender info */}
              <div>
                <fieldset className="fieldset">
                  {/* sender name */}
                  <label className="label">Your Name</label>
                  <input
                    type="text"
                    defaultValue={user?.displayName}
                    {...register("name")}
                    className="input w-full"
                    placeholder="Your Name"
                  />
                  {/* sender email */}
                  <label className="label mt-3">Your Email</label>
                  <input
                    type="text"
                    defaultValue={user?.email}
                    {...register("email")}
                    className="input w-full"
                    placeholder="Your  Email"
                  />
                  {/* sender region */}
                  <fieldset className="fieldset">
                    <legend className="fieldset-legend">Region</legend>
                    <select
                      {...register("region")}
                      defaultValue="Pick a region"
                      className="select  w-full"
                    >
                      <option disabled={true}>
                        Which wire-house you want to work?
                      </option>

                      {regions.map((r, index) => (
                        <option key={index} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </fieldset>

                  {/* sender district */}
                  <fieldset className="fieldset">
                    <legend className="fieldset-legend">Districts</legend>
                    <select
                      {...register("district")}
                      defaultValue="Pick a District"
                      className="select  w-full"
                    >
                      <option disabled={true}>Pick a District</option>

                      {districtByRegion(riderRegion).map((r, index) => (
                        <option key={index} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </fieldset>
                </fieldset>
              </div>
              {/* receiver info */}
              <div>
                <fieldset className="fieldset">
                  {/* receiver name */}
                  <label className="label">Driving License</label>
                  <input
                    type="text"
                    {...register("license")}
                    className="input w-full"
                    placeholder="Driving License"
                  />
                  {/* receiver email */}
                  <label className="label mt-3">NID</label>
                  <input
                    type="text"
                    {...register("nid")}
                    className="input w-full"
                    placeholder="NID"
                  />
                  <label className="label mt-3">Bike</label>
                  <input
                    type="text"
                    {...register("bike")}
                    className="input w-full"
                    placeholder="Bike"
                  />

                  {/* receiver address */}
                  <label className="label mt-3"> Address</label>
                  <input
                    type="text"
                    {...register("address")}
                    className="input w-full"
                    placeholder="Address"
                  />
                </fieldset>
              </div>
            </div>
            <input
              type="submit"
              className="btn btn-secondary text-black"
              value="Apply a rider"
            />
          </form>
        </div>
        <div className="flex-1">
          <img src={agentPending} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Rider;
