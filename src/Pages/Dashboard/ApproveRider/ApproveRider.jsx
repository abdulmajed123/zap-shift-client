import React from "react";
import useAxiosSequre from "../../../Hooks/useAxiosSequre";
import { useQuery } from "@tanstack/react-query";
import { FaEye, FaUserCheck } from "react-icons/fa";
import { IoPersonRemoveSharp } from "react-icons/io5";
import { MdDelete } from "react-icons/md";
import Swal from "sweetalert2";
import { FaFaceRollingEyes } from "react-icons/fa6";

const ApproveRider = () => {
  const axiosSequre = useAxiosSequre();

  const { refetch, data: riders = [] } = useQuery({
    queryKey: ["riders", "status"],
    queryFn: async () => {
      const res = await axiosSequre.get("/riders");
      return res.data;
    },
  });

  const handleRiderStatus = (rider, status) => {
    const updateInfo = { status: status, email: rider.email };
    axiosSequre.patch(`/riders/${rider._id}`, updateInfo).then((res) => {
      if (res.data.modifiedCount) {
        refetch();
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: `Rider status is set to ${status}`,
          showConfirmButton: false,
          timer: 2500,
        });
      }
    });
  };
  const handleApproval = (rider) => {
    handleRiderStatus(rider, "approved");
  };
  const handleRejection = (rider) => {
    handleRiderStatus(rider, "rejected");
  };
  return (
    <div>
      <h2> Riders Pending Approvale: {riders.length}</h2>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          {/* head */}
          <thead>
            <tr>
              <th>No</th>
              <th>Name</th>
              <th>Email</th>
              <th>District</th>
              <th>Application Status</th>
              <th>Work Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}

            {riders.map((rider, index) => (
              <tr key={rider._id}>
                <th>{index + 1}</th>
                <td>{rider.name}</td>
                <td>{rider.email}</td>
                <td>{rider.district}</td>
                <td>
                  <p
                    className={`${
                      rider.status === "approved"
                        ? "text-green-800"
                        : "text-red-500"
                    }`}
                  >
                    {rider.status}
                  </p>
                </td>
                <td>{rider.workStatus}</td>
                <td>
                  <button className="btn btn-sm btn-primary mr-2">
                    <FaEye />
                  </button>
                  <button
                    onClick={() => handleApproval(rider)}
                    className="btn btn-sm btn-primary"
                  >
                    <FaUserCheck />
                  </button>
                  <button
                    onClick={() => handleRejection(rider)}
                    className="btn btn-sm btn-primary ml-2"
                  >
                    <IoPersonRemoveSharp />
                  </button>
                  <button className="btn btn-sm btn-primary ml-2">
                    <MdDelete />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ApproveRider;
