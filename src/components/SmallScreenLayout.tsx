"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import RenderGeneralPriceData from "./RenderGeneralPriceData";
import RenderPriceData from "./RenderPriceData";

import { AlertCircle } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type SummaryType = {
  [year: string]: {
    "Hinta nyt": number;
    "Alin hinta": number;
    Keskihinta: number;
    "Ylin hinta": number;
  };
};

type SinglePrice = {
  [year: number]: number;
};

type CurrentPricesEntry = {
  [timeLabel: string]: SinglePrice;
};

interface SmallScreenLayoutProps {
  selectedDay: string;
  priceTitles: string[];
  summary: SummaryType;
  selectedYear: number[];
  currentPrices: CurrentPricesEntry;
  numberOfPreviousYears: number[];
  selectedYearData: number[];
  currentYear: number;
  updateSelectedYears: (year: number) => void;
  alv: number;
  updateAlv: (value: number) => void;
  selectableDays: string[];
  setSelectedDay: (day: string) => void;
  isSmallScreen: boolean;
  currentlySelectedDay: number;
  showAlert: boolean;
}

const SmallScreenLayout = ({
  selectedDay,
  priceTitles,
  summary,
  selectedYear,
  currentPrices,
  numberOfPreviousYears,
  selectedYearData,
  currentYear,
  updateSelectedYears,
  alv,
  updateAlv,
  selectableDays,
  setSelectedDay,
  isSmallScreen,
  currentlySelectedDay,
  showAlert,
}: SmallScreenLayoutProps) => {
  return (
    <>
      <div className="flex-1 flex mx-auto truncate flex-wrap max-w-full mb-4 mt-4 flex-col overflow-x-hidden">
        <Card className="w-full max-w-full">
          <CardHeader className="flex flex-col items-stretch space-y-0 border-b p-0">
            <div className="relative z-30 flex flex-1 flex-col justify-center gap-1 py-4 text-left even:border-l data-[active=true]:bg-muted/50 px-4">
              <div className="grid justify-center gap-1.5 leading-none">
                <label>
                  Sähkön hinta {selectableDays[currentlySelectedDay]}
                </label>
              </div>
            </div>
            {selectedYear.map((year, yearIndex) => {
              const yearKey = year.toString();
              const data = summary[yearKey];

              return (
                <div key={yearIndex}>
                  {priceTitles.map((title, titleIndex) => (
                    <div
                      key={titleIndex}
                      className="flex-1 items-top flex flex-col"
                    >
                      <div className="relative z-30 flex flex-1 flex-col gap-1 border-t px-6 py-4 text-left">
                        <div className="grid gap-1.5 leading-none">
                          <div className="flex items-start">
                            <CardDescription>
                              <label className="text-sm font-small text-left">
                                {title}
                              </label>
                            </CardDescription>
                          </div>
                        </div>
                      </div>
                      <div className="relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l data-[active=true]:bg-muted/50">
                        {selectedYear.map((year, yearIndex) => {
                          const yearKey = year.toString();
                          const data = summary[yearKey];
                          const priceValue = data
                            ? data[title as keyof typeof data]
                            : null;

                          return (
                            <div
                              key={`${titleIndex}-${yearIndex}`}
                              className="grid gap-1.5 leading-none"
                            >
                              <p className="mt-1 text-sm text-left">
                                {priceValue !== null ? (
                                  <>
                                    {selectedYear.length > 1 ? (
                                      <span>{yearKey}: </span>
                                    ) : null}
                                    <span>{priceValue} c/kWh</span>
                                  </>
                                ) : (
                                  <span>No data available for {yearKey}</span>
                                )}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </CardHeader>

          <CardContent className="w-full">
            <div className="flex flex-col">
              <RenderPriceData
                currentPrices={currentPrices}
                selectedYearData={selectedYearData}
                isSmallScreen={isSmallScreen}
              />
            </div>

            <CardHeader className="flex flex-col items-stretch space-y-0 border-b p-0" />

            {selectableDays.map((day, index) => (
              <div key={index} className="flex space-x-2">
                <button
                  data-active={day === selectedDay}
                  className="relative z-30 flex flex-1 justify-center border p-4 text-left even:border-l data-[active=true]:bg-muted/50"
                  onClick={() => setSelectedDay(day)}
                >
                  {day}
                </button>
              </div>
            ))}

            <div className="mt-4 w-[100%]">
              {showAlert && <AlertDestructive />}
            </div>

            <div className="flex flex-col space-y-4">
              <div className="grid w-full max-w items-center">
                <Label
                  htmlFor="alv"
                  className="flex flex-1 justify-center mt-5 mb-1"
                >
                  Arvolisäveroprosentti
                </Label>
                <Input
                  value={alv}
                  onChange={(e) => updateAlv(parseFloat(e.target.value))}
                  type="number"
                  className="mt-2 flex flex-1 w-full text-center border rounded-lg p-2"
                  id="alv"
                  placeholder="alv"
                />
              </div>
              <div className="grid">
                {numberOfPreviousYears.map((_, index) => (
                  <button
                    key={index}
                    data-active={selectedYearData.includes(currentYear - index)}
                    className="relative z-30 flex flex-1 justify-center border p-4 text-left even:border-l data-[active=true]:bg-muted/50"
                    onClick={() => updateSelectedYears(index)}
                  >
                    <div className="w-full flex items-center justify-center">
                      <label
                        htmlFor={`terms${index + 1}`}
                        className="text-sm font-medium leading-none text-center"
                      >
                        {currentYear - index}
                      </label>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default SmallScreenLayout;

export function AlertDestructive() {
  return (
    <Alert variant="destructive">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Huomio</AlertTitle>
      <AlertDescription>
        Huomisen hinta tiedot julkaistaan 14:05
      </AlertDescription>
    </Alert>
  );
}
