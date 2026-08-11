
import React, { useContext } from "react";
import { AuthContext } from "../AuthProvider/AuthProvider";

const Home = () => {
    const user = useContext (AuthContext)
  return (
    <div>
      <h1 className="text-4xl text-center mt-10">
        Home Page
      </h1>
    </div>
  );
};

export default Home;