import React, { useState } from "react";
import useAxiosSequre from "../../../Hooks/useAxiosSequre";
import { useQuery } from "@tanstack/react-query";
import { FaUserShield } from "react-icons/fa";
import { FiShieldOff } from "react-icons/fi";
import Swal from "sweetalert2";
import useAuth from "../../../Hooks/useAuth";

const UsersManagement = () => {
  const { user } = useAuth();
  const axiosSequre = useAxiosSequre();
  const [searchUser, setSearchUser] = useState("");
  const { refetch, data: users = [] } = useQuery({
    queryKey: ["users", searchUser],
    queryFn: async () => {
      const res = await axiosSequre.get(`/users?searchUser=${searchUser}`);
      return res.data;
    },
  });

  const handleMakeAdmin = (user) => {
    // TODO: must ast for confirmation before proceed
    const roleInfo = { role: "admin" };
    axiosSequre.patch(`/users/${user._id}/role`, roleInfo).then((res) => {
      console.log(res.data);
      if (res.data.modifiedCount) {
        refetch(),
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: `${user.displayName} marked as an Admin`,
            showConfirmButton: false,
            timer: 2500,
          });
      }
    });
  };

  const handleRemoveAdmin = (user) => {
    // TODO: must ast for confirmation after proceed
    const removeInfo = { role: "user" };
    axiosSequre.patch(`/users/${user._id}/role`, removeInfo).then((res) => {
      if (res.data.modifiedCount) {
        refetch(),
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: `${user.displayName} remove from  Admin`,
            showConfirmButton: false,
            timer: 2500,
          });
      }
    });
  };
  return (
    <div>
      <h2>Users Management Page : {users.length}</h2>
      {/* <p>search: {searchUser}</p> */}
      <div className="py-5 flex justify-center items-center">
        <label className="input">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            onChange={(e) => setSearchUser(e.target.value)}
            type="search"
            required
            placeholder="Search Users"
          />
        </label>
      </div>
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>No.</th>
              <th>User</th>
              <th>Email</th>
              <th>Role</th>
              <th>Admin Action</th>
              <th>Other Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user._Id}>
                <td>{index + 1}</td>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src={user.photoURL}
                          alt="Avatar Tailwind CSS Component"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{user.displayName}</div>
                      <div className="text-sm opacity-50">United States</div>
                    </div>
                  </div>
                </td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  {user.role === "admin" ? (
                    <button
                      onClick={() => handleRemoveAdmin(user)}
                      className="btn btn-xs btn-primary bg-red-300"
                    >
                      <FiShieldOff />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleMakeAdmin(user)}
                      className="btn btn-xs btn-primary "
                    >
                      <FaUserShield />
                    </button>
                  )}
                </td>
                <th>
                  <button className="btn btn-ghost btn-xs">details</button>
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersManagement;
