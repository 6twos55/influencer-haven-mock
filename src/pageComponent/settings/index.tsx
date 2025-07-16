"use client";

import { Button } from "@/components/ui/button";
import { useState, createElement, useEffect } from "react";
import { GoPerson, GoShieldLock, GoTrash } from "react-icons/go";
import {
  HiOutlineQuestionMarkCircle,
  HiOutlineWrenchScrewdriver,
} from "react-icons/hi2";
import { PiAt } from "react-icons/pi";
import { TbMessage2Cog } from "react-icons/tb";
import { FiMenu } from "react-icons/fi";
import AccountInfo from "./tabs/account_info";
import SocialAccount from "./tabs/social_account";
import PrivacyAccessibility from "./tabs/privacy_accessibility";
import MessageSetting from "./tabs/message_setting";
import SecurityManagement from "./tabs/security_management";
import Preference from "./tabs/preference";
import DeleteAccount from "./tabs/delete_account";
import { IconType } from "react-icons";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

interface TabItem {
  id: number;
  title: string;
  description: string;
  icon: IconType;
  component: React.FC;
}

const SettingsPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { accountType } = useSelector((state: RootState) => state.auth);

  let tabs: TabItem[] = [
    {
      id: 1,
      title: "Account Information",
      description: "Manage or edit your account",
      icon: GoPerson,
      component: AccountInfo,
    },
    {
      id: 2,
      title: "Social Accounts",
      description: "Connect your social accounts",
      icon: PiAt,
      component: SocialAccount,
    },
    {
      id: 3,
      title: "Privacy & Accessibility",
      description: "Set privacy base on interactions",
      icon: HiOutlineQuestionMarkCircle,
      component: PrivacyAccessibility,
    },
    {
      id: 4,
      title: "Message Settings",
      description: "Set and manage your chat based on interaction",
      icon: TbMessage2Cog,
      component: MessageSetting,
    },
    {
      id: 5,
      title: "Security Management",
      description: "Manage your security and connected devices",
      icon: GoShieldLock,
      component: SecurityManagement,
    },
    {
      id: 6,
      title: "Preferences",
      description: "Set and manage your preferences",
      icon: HiOutlineWrenchScrewdriver,
      component: Preference,
    },
    {
      id: 7,
      title: "Delete Account",
      description: "Delete your account",
      icon: GoTrash,
      component: DeleteAccount,
    },
  ];

  if (accountType !== "influencing") {
    tabs = tabs.filter((tab) => tab.title !== "Social Accounts");
  }

  const handlePageChange = (page: number) => {
    if (page <= tabs.length) {
      setCurrentPage(page);
      setSidebarOpen(false);
    }
  };

  const currentTab = tabs.find((tab) => tab.id === currentPage) || tabs[0];

  useEffect(() => {
    if (accountType !== "influencing" && currentPage === 2) {
      setCurrentPage(1);
    }
  }, [accountType, currentPage]);


  const TabItem = ({
    tab,
    isMobile = false,
  }: {
    tab: TabItem;
    isMobile?: boolean;
  }) => {
    const Icon = tab.icon;

    return (
      <span
        onClick={() => handlePageChange(tab.id)}
        className={`flex items-center gap-2.5 ${
          isMobile
            ? "py-3 pl-2 sm:pl-4 text-sm rounded-md hover:cursor-pointer"
            : "py-4 pl-6 lg:pl-8 hover:cursor-pointer transition-all duration-200"
        } ${currentPage === tab.id ? "bg-primary text-white" : "dark:text-gray-300"}`}
      >
        <Icon />
        <p>{tab.title}</p>
      </span>
    );
  };

  return (
    <main className="relative flex flex-col md:flex-row gap-5 lg:gap-6 xl:gap-8 p-0 sm:p-4 md:p-5 lg:p-6 xl:p-9 h-[91vh] lg:h-[87.6vh] dark:bg-[#1a1a1a]">
      <div className="md:hidden flex items-center gap-3 mt-6 sm:mt-4 ml-4 sm:ml-0">
        <Button
          variant="outline"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="h-8 px-3"
        >
          <FiMenu className="w-3 h-3 sm:w-5 sm:h-5" />
        </Button>

        <h2 className="text-[17px] sm:text-lg font-bold">Settings</h2>
      </div>

      {sidebarOpen && (
        <div className="md:hidden absolute inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black opacity-20"
            onClick={() => setSidebarOpen(false)}
          ></div>

          <aside className="relative w-4/5 max-w-xs h-full flex flex-col gap-8 py-6 px-2 sm:px-4 bg-[#EDEDED] dark:bg-[#121212]">
            <h2 className="text-base xs:text-[17px] sm:text-lg md:text-xl font-bold !leading-none">
              Settings
            </h2>
            <div className="flex flex-col gap-3 font-medium">
              {tabs.map((tab) => (
                <TabItem key={tab.id} tab={tab} isMobile={true} />
              ))}
            </div>
          </aside>
        </div>
      )}

      <aside className="hidden md:flex w-[35%] lg:w-[30%] h-full flex-col gap-8 py-8 rounded-xl bg-[#EDEDED] dark:bg-[#121212]">
        <h2 className="text-[15px] xs:text-[17px] sm:text-lg md:text-xl pl-6 lg:pl-8 font-bold !leading-none">
          Settings
        </h2>

        <div className="font-medium text-sm">
          {tabs.map((tab, index) => (
            <TabItem key={index} tab={tab} />
          ))}
        </div>
      </aside>

      <section className="w-full md:w-[70%] xl:w-full h-fit max-h-full overflow-y-auto scrollable flex flex-col py-8 px-5 sm:px-6 lg:p-8 sm:rounded-xl bg-[#EDEDED] dark:bg-[#121212]">
        <header className="lg:w-[70%] flex flex-col gap-1 lg:gap-2 pb-5 border-b border-b-[#BCBCBC]">
          <h2 className="text-base sm:text-lg md:text-xl font-bold !leading-none">
            {currentTab.title}
          </h2>
          <sub className="text-[13px] sm:text-[14px] text-[#5F5F5F] dark:text-gray-300 leading-snug">
            {currentTab.description}
          </sub>
        </header>

        <div className="lg:w-[70%] mt-8 text-sm">
          {currentTab && createElement(currentTab.component)}
        </div>
      </section>
    </main>
  );
};

export default SettingsPage;
