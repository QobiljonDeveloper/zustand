import React from "react";
import { useUsersApi } from "../../api/hooks/useStudent";
import StudentView from "../student-view/StudentView";

const All = () => {
  const { getUsers } = useUsersApi();
  const users = getUsers?.data || [];
  return (
    <div>
      <StudentView data={users} />;
    </div>
  );
};

export default All;
