"use client";

import React from "react";
import { useParams } from "next/navigation";
import ViewUserPage from "@/pageComponent/user";

const ViewUser = () => {
  const params = useParams();
  const id = params.id as string;

  return (
    <div>
      <ViewUserPage id={id} />
    </div>
  );
};

export default ViewUser;
