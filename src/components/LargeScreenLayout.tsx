"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import React from "react";
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import RenderGeneralPriceData from "./RenderGeneralPriceData";
import RenderPriceData from "./RenderPriceData";

import { AlertCircle } from "lucide-react"
 
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

type SummaryType = {
    [year: string]: {
        "Hinta nyt": number;
        "Alin hinta": number;
        "Keskihinta": number;
        "Ylin hinta": number;
    }
};


type SinglePrice = {
  [year: number]: number;
};

type CurrentPricesEntry = {
  [timeLabel: string]: SinglePrice; 
};

interface LargeScreenLayoutProps {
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

const LargeScreenLayout = ({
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
    showAlert
}: LargeScreenLayoutProps) => {

    return (
      <>
        <div className="mb-4 mt-4 w-half flex max-h-half">
          <Card className="w-full">
            <CardHeader className="space-x-2 flex flex-col items-stretch space-y-0 border-b p-0 sm:flex-row">
              <div className="relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l data-[active=true]:bg-muted/50 sm:border-0 sm:border-t-0 sm:px-8 sm:py-6">
                <div className="grid gap-1.5 leading-none">
                  Sähkön hinta {selectableDays[currentlySelectedDay]}
                </div>
              </div>

              {priceTitles.map((title, titleIndex) => (
                <div key={titleIndex} className="flex-1 items-top flex space-x-2">
                  <div className="relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l data-[active=true]:bg-muted/50 sm:border-l sm:border-t-0 sm:px-8">
                    <div className="grid gap-1.5 leading-none">
                      <CardDescription>{title}</CardDescription>
                    </div>
                  </div>
                </div>
              ))}
            </CardHeader>

            {selectedYear.map((title, titleIndex) => (
              <div key={titleIndex} className="flex flex-col items-stretch space-y-0 space-x-2 border-b p-0 sm:flex-row">
                <div className="relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l data-[active=true]:bg-muted/50 sm:border-t-0 sm:px-8">
                  <div className="grid gap-1.5 leading-none">{title}</div>
                </div>
                <RenderGeneralPriceData
                  priceTitles={priceTitles}
                  summary={summary}
                  selectedYear={selectedYear}
                  isSmallScreen={isSmallScreen}
                  year={title}
                  yearIndex={titleIndex}
                />
              </div>
            ))}
            <CardContent className="w-full mt-10">
              <div className="flex flex-col">
                <RenderPriceData
                  currentPrices={currentPrices}
                  selectedYearData={selectedYearData}
                  isSmallScreen={isSmallScreen}
                />
              </div>
              <CardHeader className="flex flex-col items-stretch space-y-0 border-b p-0 sm:flex-row" />
              <div className="flex space-y-0">
                {numberOfPreviousYears.map((_, index) => (
                  <button
                    key={index}
                    data-active={selectedYearData.includes(currentYear - index)}
                    className="relative z-30 flex flex-1 flex-col justify-center gap-1 space-y-0 border p-0 px-6 py-4 text-left even:border-l data-[active=true]:bg-muted/50 sm:border-l sm:border-t-0 sm:px-8 sm:py-6"
                    onClick={() => updateSelectedYears(index)}
                  >
                    <div
                      id={`years${currentYear - index}`}
                      className="w-full h-full"
                    >
                      <div className="grid gap-1.5 leading-none">
                        <label
                          htmlFor={`terms${index + 1}`}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {currentYear - index}
                        </label>
                      </div>
                    </div>
                  </button>
                ))}

                <div className="grid w-full ml-2 mr-2  max-w-sm items-center gap-1.5">
                  <Label htmlFor="alv" className="flex justify-center mt-2">
                    Arvolisäveroprosentti
                  </Label>
                  <Input
                    value={alv}
                    onChange={(e) => updateAlv(parseFloat(e.target.value))}
                    type="number"
                    className="mt-2 text-center border rounded-lg p-2"
                    id="alv"
                    placeholder="alv"
                  />
                </div>
                {selectableDays.map((_, index) => (
                  <div key={index} className="items-top flex space-x-2">
                    <button
                      key={index}
                      data-active={selectableDays[index] === selectedDay}
                      className="relative z-30 flex flex-1 flex-col justify-center gap-1 space-y-0 border p-0 px-6 py-4 text-left even:border-l data-[active=true]:bg-muted/50 sm:border-l sm:border-t-0 sm:px-8 sm:py-6"
                      onClick={() => setSelectedDay(selectableDays[index])}
                    >
                      {selectableDays[index]}
                    </button>
                  </div>
                ))}
              </div>

            </CardContent>
            <div className="w-[100%] flex items-center justify-center">
              <div className="w-[95%]">
                {showAlert && <AlertDestructive />}
              </div>
            </div>
          </Card>
        </div>
      </>
    );
  };
  
  export default LargeScreenLayout;

  export function AlertDestructive() {
    return (
      <Alert variant="destructive" className="mb-4">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Huomio</AlertTitle>
        <AlertDescription>
          Huomisen hinnat julkaistaan 14:05
        </AlertDescription>
      </Alert>
    )
  }