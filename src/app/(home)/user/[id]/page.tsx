"use client";

import React from "react";
import ViewUserPage from "@/pageComponent/user";

const ViewUser = ({ params }: { params: { id: string } }) => {
  

  return (
    <div>
      <ViewUserPage id={params.id} />
    </div>
  );
};

export default ViewUser;
