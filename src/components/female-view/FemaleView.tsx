import StudentView from "../student-view/StudentView";
import { useUsersApi } from "../../api/hooks/useStudent";

const FemaleView = () => {
  const { getUsers } = useUsersApi();
  const users = getUsers?.data || [];

  const maleCount = users.filter(
    (item: any) => item.gender && item.gender.toLowerCase() === "female"
  );
  console.log(users);
  return <StudentView data={maleCount} />;
};

export default FemaleView;
