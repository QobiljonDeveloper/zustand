import Box from "@/components/ui/Box";
import Title from "@/components/ui/Title";
import { UsersRound } from "lucide-react";
import { memo, useState } from "react";
import { useUsersApi } from "../../api/hooks/useStudent";

const Statistic = () => {
  const { getUsers } = useUsersApi();
  const users = getUsers.data || [];
  const [selectedGender, _] = useState("all");

  const getFilteredUsers = () => {
    if (selectedGender === "all") {
      return users;
    } else {
      return users.filter(
        (user: any) => user.gender.toLowerCase() === selectedGender
      );
    }
  };

  const maleCount = users.filter(
    (item: any) => item.gender && item.gender.toLowerCase() === "male"
  ).length;
  const femaleCount = users?.filter(
    (item: any) => item.gender && item.gender.toLowerCase() === "female"
  ).length;

  const displayUsers = getFilteredUsers();

  const genderCount = displayUsers.length;
  return (
    <div>
      <Box>
        <Title>Statistic</Title>
      </Box>
      <Box>
        <div className="grid md:grid-cols-5 gap-3">
          <div className="border border-slate-200 p-3 rounded-xl relative">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold">{genderCount}</h3>

              <p className="text-gray-500">Jami O'quvchilar</p>
            </div>
            <div className="absolute top-0 right-0">
              <UsersRound className="size-20 text-gray-300" />
            </div>
          </div>
          <div className="border border-slate-200 p-3 rounded-xl relative">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold">{maleCount}</h3>
              <p className="text-gray-500">O'g'il bolalar</p>
            </div>
            <div className="absolute top-0 right-0">
              <UsersRound className="size-20 text-gray-300" />
            </div>
          </div>
          <div className="border border-slate-200 p-3 rounded-xl relative">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold">{femaleCount}</h3>
              <p className="text-gray-500">Qiz bolalar</p>
            </div>
            <div className="absolute top-0 right-0">
              <UsersRound className="size-20 text-gray-300" />
            </div>
          </div>
        </div>
      </Box>
    </div>
  );
};

export default memo(Statistic);
