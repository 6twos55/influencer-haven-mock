import React from "react";
import TwoFactorAuth from "../components/TwoFactorAuth";

const SecurityManagement = () => {
  return <> <span className="flex justify-between gap-2">
                <span className="flex flex-col gap-1">
                  <p className="font-medium">Google Authenticator (2FA)</p>
                  <p className="text-[12px] text-[#736E6E] dark:text-gray-400">
                    Use the Authenticator to get verification codes for better
                    security
                  </p>
                </span>

                <TwoFactorAuth />
              </span></>;
};

export default SecurityManagement;
