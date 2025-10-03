import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../index";



export const useUsersApi = () => {
  const queryClient = useQueryClient();

  const getUsers = useQuery<any, Error>({
    queryKey: ["users"],
    queryFn: () => api.get("user").then((res) => res.data),
  });

  const createUser = useMutation<any, Error, Omit<any, "id">>({
    mutationFn: (body) => api.post("user", body).then((res) => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  const updateUser = useMutation<any, Error, any>({
    mutationFn: (body) =>
      api.put(`user/${body.id}`, body).then((res) => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  const deleteUser = useMutation<any, Error, number>({
    mutationFn: (id) => api.delete(`user/${id}`).then((res) => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  return { getUsers, createUser, updateUser, deleteUser };
};
