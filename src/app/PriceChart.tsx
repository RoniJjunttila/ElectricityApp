"use client";
import React, { useEffect, useState } from "react";
import LargeScreenLayout from "@/components/LargeScreenLayout";
import SmallScreenLayout from "@/components/SmallScreenLayout";

/* https://aws.amazon.com/blogs/developer/introducing-net-core-support-for-aws-amplify-backend-functions/ */

/* https://www.youtube.com/watch?v=_Nzw5w2PuOA */
/* https://eu-central-1.console.aws.amazon.com/events/home?region=eu-central-1#/ */
/* https://eu-central-1.console.aws.amazon.com/lambda/home?region=eu-central-1#/begin */

/* throttle */

/* retry */

type ChartEntry = {
  label: string,
  color: string
}

type ChartConfig = {
  [key: string]: ChartEntry;
};

type SinglePrice = {
  [year: number]: number;
};

type CurrentPricesEntry = {
  [timeLabel: string]: SinglePrice; 
};

const currentYear = new Date().getUTCFullYear();
const tempConfig: ChartConfig = {};
const colors = ["#ff5733", "#33ff57", "#3357ff", "#ff33a6"];

for (let i = 0; i < 4; i++) {
  const year = (currentYear - i).toString();
  tempConfig[year] = {
    label: year,
    color: colors[i],
  };
}

export default function PriceChart() {

  const [selectedYearData, setSelectedYearData] = useState<number[]>([currentYear]);
  const [selectedDay, setSelectedDay] = useState<string>("tänään");
  const [currentlySelectedDay, setCurrentlySelectedDay] = useState(1); 
  const [selectedYear, setSelectedYear] = useState<number[]>([currentYear]);
  const [alv, setAlv] = useState<number>(25.5);
  const [currentPrices, setCurrentPrices] = useState<CurrentPricesEntry>({});
  const [showAlert, setShowAlert] = useState<boolean>(false);

  type SummaryType = { [year: string]: { "Hinta nyt": number; "Alin hinta": number; "Keskihinta": number; "Ylin hinta": number } }
  
  const [summary, setSummary] = useState<SummaryType>({});

  useEffect(() => {
    let daySelector = 0;
    switch (selectedDay) {
      case 'tänään':
        daySelector = 1
        setCurrentlySelectedDay(1);
        break;
      case 'eilen':
        daySelector = 0
        setCurrentlySelectedDay(0);
        break;
      case 'huomenna':
        daySelector = 2
        setCurrentlySelectedDay(2);
        break;
      default:
        break;
    }

    const fetchSummaryData = async () => {
      try {
        const response = await fetch('/api/summary'); 
        type YearData = {
          min: number;
          max: number;
          average: number;
        }
  
        type Entry = {
          _id: string;
          __v: number;
          [year: string]: YearData | string | number; 
        };
  
        const data: Entry[] = await response.json();
        const formattedSummary: SummaryType = {};
        for (const year in data[daySelector]) {
          if (year !== "_id" && year !== "__v") {
            const { min, max, average } = data[daySelector][year] as YearData;
            formattedSummary[year] = {
              "Hinta nyt": 100, 
              "Alin hinta": parseFloat(min.toFixed(2)),
              "Keskihinta": parseFloat(average.toFixed(2)),
              "Ylin hinta": parseFloat(max.toFixed(2)) 
            }
          }
        }

        return formattedSummary;
       
      } catch (error) {
        console.error('Error fetching the summary data:', error);
        return {};
      } 
    };
  
    const fetchData = async () => {
      try {
        const summary = await fetchSummaryData(); 
        const response = await fetch('/api/daily'); 
        const data = await response.json();

        if(!data[2] && daySelector === 2) {
          setShowAlert(true);
          setSummary({});
          setCurrentPrices({});
          return /* jos huomisen data puuttuu niin sillon tää eli 00 jälkeen pitäs tehä db update  */
        }
        setShowAlert(false);
        const adjustedHour = (new Date().getUTCHours() + 2) % 24; // UTC+2 eikä +3 koska täytyy saaha alkavan tunnin data
        const formatedAdjustedHour = adjustedHour < 10 ? 0 + adjustedHour.toString() : adjustedHour  
        if(data[daySelector]) {
          const years =  Object.keys(summary)
          const updateSummary = years.reduce((acc, year) => {
            const priceNow = data[daySelector]['klo ' + formatedAdjustedHour][year].toFixed(2) 
            return {
              ...acc,
              [year]: {
                ...acc[year],
                "Hinta nyt": priceNow
              }
            };
          }, summary);
         setSummary(updateSummary); 
        }

        delete data[0]._id;
        delete data[0]['__v'];
        delete data[1]._id;
        delete data[1]['__v'];
        if(data[2]) {
          delete data[2]._id;
          delete data[2]['__v'];
        }
        setCurrentPrices(data[daySelector]); 
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
  
    fetchData();
  }, [selectedDay]);

  const calculateAlv = (price: number, newAlv: number) => {
    const removeAlv = price / (alv / 100 + 1);  
    const newPrice = removeAlv * (newAlv / 100 + 1);
    return newPrice;
  }

  const updateAlv = (newAlv: number) => {
    
    if(typeof newAlv !== 'number' || isNaN(newAlv)) {
      setAlv(25.5);
      return
    } else {
      setAlv(newAlv);
    }
    
    type CurrentPriceData = {
      [year: string]: number;  
    };

    setCurrentPrices((prev) => {
      const updatedPrices = { ...prev };  
      console.log(updatedPrices); 
      for (const key in updatedPrices) {
        const currentYearPrices = updatedPrices[key] as CurrentPriceData;
        const price = Number(currentYearPrices[currentYear]);
        currentYearPrices[currentYear] = parseFloat(calculateAlv(price, newAlv).toFixed(2));
      } 
      return updatedPrices;  
    });

    type PriceData = {
      "Hinta nyt": number;
      "Alin hinta": number;
      "Keskihinta": number;
      "Ylin hinta": number;
    }

    type Summary = {
      [year: string]: PriceData;
    }

    setSummary((prev: Summary) => {
      const update = { ...prev }; 
      
      if (update[currentYear]) {
        for (const key in update[currentYear]) {
          const price = update[currentYear][key as keyof PriceData];
          update[currentYear][key as keyof PriceData] = parseFloat(calculateAlv(price, newAlv).toFixed(2));
        }
      }
      
      return update;
    });
  };

  const updateSelectedYears = (id: number) => {

    const year = currentYear - id;
    setSelectedYear((prev) => {
      const update = [...prev];
      if(update.includes(year)) {
        const index = update.findIndex((item) => item === year);
        update.splice(index, 1);
        return update;
      }
      update.push(year);
      return update;
    })

      setSelectedYearData((prev) => {
      const update = [...prev];
      if (update.includes(currentYear - id)) {
        const getIndex = update.findIndex((item) => item === year);
        update.splice(getIndex, 1);
        return update;
      }
      update.push(year);
      return update;
    });
  };

  const numberOfPreviousYears = Array(4).fill(0);
  const selectableDays = ["eilen", "tänään", "huomenna"];
  const priceTitles = ["Hinta nyt", "Alin hinta", "Keskihinta", "Ylin hinta"];
 
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth <= 1024);
    };

    window.addEventListener('resize', handleResize);
    handleResize(); 

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      {!isSmallScreen ? (
        <LargeScreenLayout
          selectedDay={selectedDay}
          priceTitles={priceTitles}
          summary={summary}
          selectedYear={selectedYear}
          currentPrices={currentPrices}
          numberOfPreviousYears={numberOfPreviousYears}
          selectedYearData={selectedYearData}
          currentYear={currentYear}
          updateSelectedYears={updateSelectedYears}
          alv={alv}
          updateAlv={updateAlv}
          selectableDays={selectableDays}
          setSelectedDay={setSelectedDay}
          isSmallScreen={isSmallScreen}
          currentlySelectedDay={currentlySelectedDay}
          showAlert={showAlert}
        />
      ) : (
        <div className="flex justify-center">
          <div className="w-[95%]">
            <SmallScreenLayout
              selectedDay={selectedDay}
              priceTitles={priceTitles}
              summary={summary}
              selectedYear={selectedYear}
              currentPrices={currentPrices}
              numberOfPreviousYears={numberOfPreviousYears}
              selectedYearData={selectedYearData}
              currentYear={currentYear}
              updateSelectedYears={updateSelectedYears}
              alv={alv}
              updateAlv={updateAlv}
              selectableDays={selectableDays}
              setSelectedDay={setSelectedDay}
              isSmallScreen={isSmallScreen}
              currentlySelectedDay={currentlySelectedDay}
              showAlert={showAlert}
            />
          </div>
        </div>
      )}
    </>
  );
}

