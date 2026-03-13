import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { userContext } from "../context/Context";

const User = () => {
  const { users } = useContext(userContext);
  return (
    <div>
      <h1 className="text-2xl">User list</h1>
      <div className="mt-10 w-1/5 flex flex-col gap-5">
        {users.map((u) => (
          <Link key={u.id} to={`/user/${u.id}`} className="bg-blue-200 p-3">
            {u.username}
          </Link>
        ))}
      </div>

      
    </div>
  );
};

export default User;
