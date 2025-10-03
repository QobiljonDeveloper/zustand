import { memo } from "react";
import Box from "@/components/ui/Box";
import Title from "@/components/ui/Title";
import StudentView from "@/components/student-view/StudentView";
import { useUsersApi } from "../../api/hooks/useStudent";
import { Link, Outlet } from "react-router-dom";

const Student = () => {
  const { getUsers } = useUsersApi();
  const users = getUsers.data || [];

  return (
    <div>
      <Box>
        <div className="flex justify-between">
          <Title>Student</Title>
        </div>
      </Box>
      <Box>
        <div className="flex gap-6">
          <Link to={""} className="border-b-2 border-blue-500">
            All
          </Link>
          <Link className="border-b-2 border-transparent" to={"male"}>
            Male
          </Link>
          <Link className="border-b-2 border-transparent" to={"female"}>
            Female
          </Link>
        </div>
      </Box>
      <Outlet />
    </div>
  );
};

export default memo(Student);
