"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import Link from "next/link";
import React, { useState } from "react";
import { FaChevronDown, FaChevronUp, FaQuestion } from "react-icons/fa";
import Image from "next/image";
import { Dialog } from "@/components/ui/dialog";
import { DialogTrigger } from "@radix-ui/react-dialog";
import PaymentDialog from "./components/PaymentDialog";
import WithdrawDialog from "./components/Withdraw";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import TransactionDialog from "./components/TransactionDialog";

const dailyChartData = [
  { month: "12 AM", income: 50, outgoing: 30 },
  { month: "4 AM", income: 20, outgoing: 300 },
  { month: "8 AM", income: 150, outgoing: 80 },
  { month: "12 PM", income: 250, outgoing: 120 },
  { month: "4 PM", income: 180, outgoing: 90 },
  { month: "8 PM", income: 300, outgoing: 140 },
];

const weeklyChartData = [
  { month: "Sunday", income: 650, outgoing: 300 },
  { month: "Monday", income: 650, outgoing: 300 },
  { month: "Tuesday", income: 305, outgoing: 810 },
  { month: "Wednesday", income: 550, outgoing: 20 },
  { month: "Thursday", income: 73, outgoing: 190 },
  { month: "Friday", income: 900, outgoing: 130 },
  { month: "Saturday", income: 214, outgoing: 140 },
];

const monthlyChartData = [
  { month: "January", income: 650, outgoing: 300 },
  { month: "February", income: 305, outgoing: 810 },
  { month: "March", income: 550, outgoing: 20 },
  { month: "April", income: 73, outgoing: 190 },
  { month: "May", income: 900, outgoing: 130 },
  { month: "June", income: 214, outgoing: 140 },
  { month: "July", income: 214, outgoing: 500 },
  { month: "August", income: 214, outgoing: 140 },
  { month: "September", income: 214, outgoing: 140 },
  { month: "October", income: 10, outgoing: 200 },
  { month: "November", income: 340, outgoing: 6 },
  { month: "December", income: 200, outgoing: 300 },
];

const chartConfig = {
  income: {
    label: "Income",
    color: "hsl(var(--chart-1))",
  },
  outgoing: {
    label: "Outgoing",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

const BillsPaymentPage = () => {
  const authentication = useSelector((state: RootState) => state.auth);
  const [activeChart, setActiveChart] = useState("daily");
  const [isOpen, setIsOpen] = useState(false);
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState("2024");

  // continue here
  const [transactionsLoading, setTransactionsLoading] = useState(false);

  const handleChartChange = (chart: string) => {
    setActiveChart(chart);
  };

  const dates = ["2024", "2025"];
  const transactionList = [4];

  return (
    <main className="px-4 py-4 font-raleway lg:px-8 lg:py-6 xl:px-16 xl:py-6">
      <span className="flex flex-col gap-1.5 sm:gap-2.5 mb-8 sm:mb-12 md:mb-14">
        <div className="text-2xl xs:text-[28px] sm:text-3xl lg:text-4xl font-bold">
          Bills and Payments
        </div>

        <p className="text-[13px] sm:text-[15px] text-[#5F5F5F] dark:text-gray-300 leading-snug">
          You'll find all your transactions info here once you receive your
          first payment.
        </p>
      </span>

      <section className="flex flex-col lg:flex-row gap-6 md:gap-8 xl:gap-10 mb-10">
        <span className="flex flex-col sm:flex-row gap-4 md:gap-6 lg:gap-8 xl:gap-10 sm:h-[265px] lg:w-[56%] xl:w-[50%]">
          <div className="flex flex-col gap-2 w-full">
            <p className="font-bold">Available funds</p>

            <div className="flex flex-col justify-between gap-5 sm:gap-0 border border-gray-300 rounded-xl px-3 sm:px-3.5 py-3 h-full dark:bg-[#1a1a1a] dark:border-gray-500">
              <div className="flex flex-col gap-3">
                <span className="flex items-center gap-2">
                  <p className="font-bold text-[15px] xl:text-base dark:text-gray-300">
                    Balance available for use
                  </p>
                  <FaQuestion className="w-3.5 h-3.5 p-1 bg-gray-400 text-white rounded-full" />
                </span>

                <h3 className="text-2xl xs:text-[28px] sm:text-3xl font-bold">
                  ${authentication.wallet.usdcBalance.toLocaleString()}
                </h3>
              </div>

              <div className="flex flex-col gap-2.5">
                <Button className="w-fit text-sm" disabled>
                  Withdraw balance
                </Button>
                <Link
                  href="#"
                  className="underline text-sm dark:text-[#b2b5b8]"
                >
                  Add/Manage payout methods
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 w-full">
            <span className="flex items-center gap-2">
              <p className="font-bold">Future payments</p>
              <FaQuestion className="w-3.5 h-3.5 p-1 bg-gray-400 text-white rounded-full" />
            </span>

            <div className="flex flex-col justify-between gap-5 sm:gap-0 border border-gray-300 rounded-xl px-3 sm:px-3.5 py-3 h-full dark:bg-[#1a1a1a] dark:border-gray-500">
              <div className="flex flex-col gap-3">
                <span className="flex items-center gap-2">
                  <p className="font-bold text-[15px] xl:text-base dark:text-gray-300">
                    Payments being cleared
                  </p>
                  <FaQuestion className="w-3.5 h-3.5 p-1 bg-gray-400 text-white rounded-full" />
                </span>

                <h3 className="text-2xl xs:text-[28px] sm:text-3xl font-bold">
                  $0.00
                </h3>
              </div>

              <div className="flex flex-col gap-2 border-t border-gray-300 dark:border-gray-500 pt-3">
                <span className="flex items-center gap-2">
                  <p className="font-medium text-sm dark:text-gray-300">
                    Payments for active orders
                  </p>
                  <FaQuestion className="w-3.5 h-3.5 p-1 bg-gray-400 text-white rounded-full" />
                </span>

                <h3 className="text-3xl font-bold">_</h3>

                <p className="text-[13px] dark:text-[#b2b5b8]">Coming soon</p>
              </div>
            </div>
          </div>
        </span>

        <span className="flex flex-col gap-2 lg:w-[44%] xl:w-[50%]">
          <p className="font-bold">Analytics</p>

          <div className="flex flex-col gap-6 sm:gap-8 border border-gray-300 p-2 sm:p-3.5 rounded-[20px] sm:rounded-[26px] dark:bg-[#1a1a1a] dark:border-gray-500">
            <span className="flex text-xs xs:text-[13px] xl:text-sm border border-gray-300 p-0.5 rounded-[14px] dark:border-gray-500">
              <div
                onClick={() => handleChartChange("daily")}
                className={`rounded-xl w-full text-center py-1.5 cursor-pointer ${
                  activeChart === "daily" ? "bg-primary text-white" : ""
                }`}
              >
                Daily
              </div>
              <div
                onClick={() => handleChartChange("weekly")}
                className={`rounded-xl w-full text-center py-1.5 cursor-pointer ${
                  activeChart === "weekly" ? "bg-primary text-white" : ""
                }`}
              >
                Weekly
              </div>
              <div
                onClick={() => handleChartChange("monthly")}
                className={`rounded-xl w-full text-center py-1.5 cursor-pointer ${
                  activeChart === "monthly" ? "bg-primary text-white" : ""
                }`}
              >
                Monthly
              </div>
            </span>

            <span className="max-w-auto overflow-x-auto scrollable">
              <ChartContainer
                config={chartConfig}
                className={`h-64 mb-1.5 sm:mb-2 ${
                  activeChart === "daily"
                    ? "w-[450px] xs:w-[500px] sm:w-full"
                    : activeChart === "weekly"
                    ? "w-[450px] xs:w-[550px] sm:w-full"
                    : "w-[690px] sm:w-[1000px]"
                }`}
              >
                <LineChart
                  accessibilityLayer
                  data={
                    activeChart === "daily"
                      ? dailyChartData
                      : activeChart === "weekly"
                      ? weeklyChartData
                      : monthlyChartData
                  }
                  margin={{
                    left: 0,
                    right: 0,
                  }}
                >
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => {
                      if (activeChart === "daily") {
                        return value.slice(0, 5);
                      } else {
                        return value.length > 3 ? value.slice(0, 3) : value;
                      }
                    }}
                  />
                  <YAxis
                    domain={[0, 1000]}
                    tickLine={false}
                    axisLine={false}
                    tickMargin={10}
                    ticks={[0, 200, 400, 600, 800, 1000]}
                    tickFormatter={(value) => {
                      if (value >= 1000) {
                        return value % 1000 === 0
                          ? `$${value / 1000}k`
                          : `$${(value / 1000).toFixed(1)}k`;
                      }
                      return `$${value}`;
                    }}
                    width={50}
                  />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent />}
                  />
                  <Line
                    dataKey="income"
                    type="monotone"
                    stroke="var(--color-income)"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    dataKey="outgoing"
                    type="monotone"
                    stroke="var(--color-outgoing)"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ChartContainer>
            </span>
          </div>
        </span>
      </section>

      <span className="flex gap-2 xs:gap-3 justify-start xs:justify-end mb-10 md:mb-8">
        <Dialog open={isWithdrawOpen} onOpenChange={setIsWithdrawOpen}>
          <DialogTrigger asChild>
            <Button className="!text-sm sm:text-[15px]">
              Withdraw balance
            </Button>
          </DialogTrigger>

          <WithdrawDialog isWithdrawOpen={isWithdrawOpen} />
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="!text-sm sm:text-[15px]">Deposit</Button>
          </DialogTrigger>

          <PaymentDialog address={authentication.wallet.walletAddress} />
        </Dialog>
      </span>

      <section className="flex flex-col gap-6 sm:gap-8 mb-4 md:mb-6">
        <span className="flex flex-col gap-3 sm:gap-5">
          <DropdownMenu
            modal={false}
            open={isOpen}
            onOpenChange={(open) => setIsOpen(open)}
          >
            <DropdownMenuTrigger asChild>
              <div className="w-fit py-2 px-3 flex gap-2 items-center rounded-xl cursor-pointer border border-gray-300 text-sm sm:text-[15px] md:text-base dark:border-gray-500">
                <p>{selectedDate}</p>

                {isOpen ? (
                  <FaChevronUp className="text-gray-500 dark:text-white" />
                ) : (
                  <FaChevronDown className="text-gray-500 dark:text-white" />
                )}
              </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              className="w-fit text-black bg-white dark:bg-[#101010] dark:text-white dark:border-gray-500 rounded-xl max-h-72 scrollable !p-2"
              align="start"
            >
              {dates.map((date, index) => (
                <DropdownMenuItem
                  key={index}
                  className="cursor-pointer dark:hover:bg-gray-800 py-2"
                  onClick={() => setSelectedDate(date)}
                >
                  {date}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <p className="text-[13px] xs:text-sm">
            Showing {transactionList.length}{" "}
            {transactionList.length === 1 ? "result" : "results"}
          </p>
        </span>

        <>
          <Table className="min-w-[650px] xs:min-w-[700px] sm:min-w-[850px] mb-2 overflow-x-auto scrollable">
            <TableHeader>
              <TableRow className="text-gray-400 text-[11px] sm:text-[12px] lg:text-[13px]">
                <TableHead className="text-[11px] sm:text-[12px] lg:text-[13px]">
                  DATE AND TIME
                </TableHead>
                <TableHead className="text-[11px] sm:text-[12px] lg:text-[13px]">
                  CONFIRMATION STATUS
                </TableHead>
                <TableHead className="text-[11px] sm:text-[12px] lg:text-[13px]">
                  SIGNATURE
                </TableHead>
                <TableHead className="text-[11px] sm:text-[12px] lg:text-[13px]">
                  SLOT
                </TableHead>
              </TableRow>
            </TableHeader>

            {transactionList.length > 0 && (
              <TableBody>
                {transactionsLoading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8">
                      <div className="flex justify-center items-center">
                        <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full"></div>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : transactionList.length > 0 ? (
                  transactionList.map((item, index) => (
                    <Dialog key={index}>
                      <DialogTrigger asChild>
                        <TableRow className="cursor-pointer">
                          <TableCell className="font-semibold py-4 md:py-5 text-[11px] sm:text-[12px] lg:text-[13px]">
                            Mar 29, 2025 12:43:45 PM
                          </TableCell>
                          <TableCell className="text-[11px] sm:text-[12px] lg:text-[13px]">
                            <span className="px-3 py-1.5 rounded-2xl font-medium text-green-600 bg-green-100 dark:bg-green-300">
                              Finalized
                            </span>
                          </TableCell>
                          <TableCell className="text-[11px] sm:text-[12px] lg:text-[13px] font-semibold">
                            5kjfldfjldifihjfdl79fkdffdd
                          </TableCell>
                          <TableCell className="text-[11px] sm:text-[12px] lg:text-[13px]">
                            3706379087364
                          </TableCell>
                        </TableRow>
                      </DialogTrigger>

                      <TransactionDialog />
                    </Dialog>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="text-[11px] sm:text-[12px] lg:text-[13px] font-medium sm:text-center py-4 md:py-5"
                    >
                      No available orders
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            )}
          </Table>

          {transactionList.length === 0 && (
            <div className="flex flex-col items-center">
              <Image
                src="shelf.svg"
                alt="Empty list"
                width={250}
                height={100}
              />

              <span className="flex flex-col gap-1 items-center">
                <h4 className="font-bold text-center">
                  Beginnings are so exciting!
                </h4>
                <p className="text-[13px] text-gray-500 dark:text-gray-400 text-center">
                  You'll find all your transactions info here once you complete
                  your first order.
                </p>
              </span>
            </div>
          )}
        </>
      </section>
    </main>
  );
};

export default BillsPaymentPage;
