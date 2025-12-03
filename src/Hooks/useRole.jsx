import React from "react";
import useAuth from "./useAuth";
import useAxiosSequre from "./useAxiosSequre";
import { useQuery } from "@tanstack/react-query";

const useRole = () => {
  const { user } = useAuth();
  const axiosSequr = useAxiosSequre();
  const { isLoading: roleLoading, data: role = "user" } = useQuery({
    queryKey: ["user-role", user?.email],
    queryFn: async () => {
      const res = await axiosSequr.get(`/users/${user.email}/role`);
      return res.data?.role || "user";
    },
  });
  return { role, roleLoading };
};

export default useRole;
