import StudentView from "../student-view/StudentView";
import { useUsersApi } from "../../api/hooks/useStudent";


const MaleView = () => {
  const { getUsers } = useUsersApi();
  const users = getUsers?.data || [];

  const maleCount = users.filter(
    (item: any) => item.gender && item.gender.toLowerCase() === "male"
  );
  console.log(users);

  return (
    <>
      <StudentView data={maleCount} />
    </>
  );
};

export default MaleView;
