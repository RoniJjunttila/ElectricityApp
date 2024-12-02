import React from "react";

interface RenderGeneralPriceDataProps {
  priceTitles: string[];
  summary: Record<string, Record<string, number | null>>;
  selectedYear: number[];
  isSmallScreen: boolean;
  year: number;
  yearIndex: number;
}

const RenderGeneralPriceData: React.FC<RenderGeneralPriceDataProps> = ({
  priceTitles,
  summary,
  selectedYear,
  isSmallScreen,
  year,
  yearIndex
}) => {
  return (
    <>
      {!isSmallScreen ? (
        <>
          {priceTitles.map((title, titleIndex) => {
            const yearKey = year?.toString();
            const data = summary[yearKey];
            const priceValue = data ? data[title as keyof typeof data] : null;

            return (
              <div key={`${yearIndex}-${titleIndex}`} className="flex flex-1 space-x-2">
                <div className="relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 text-left even:border-l data-[active=true]:bg-muted/50 sm:border-l sm:border-t-0 sm:px-8">
                  <div className="grid gap-1.5 leading-none">
                    <p className="mt-0">
                      {priceValue !== null ? (
                        <>{priceValue} c/kWh</>
                      ) : (
                        <span style={{fontSize: 'small'}}>No data for {yearKey}</span>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
      </>
      ) : (
        <>
          <div className="relative z-30 flex flex-1 flex-col justify-start gap-1 text-left data-[active=true]:bg-muted/50 ">
            <div className="items-start flex space-x-6">
              <div className="grid gap-1.5 leading-none">
                {selectedYear.map((year, yearIndex) => {
                  const yearKey = year.toString();
                  const data = summary[yearKey];
                  const priceValue = data
                    ? data[priceTitles[yearIndex] as keyof typeof data]
                    : null;

                  return (
                    <p
                      key={`${yearIndex}`}
                      className="mt-1 text-sm text-left"
                    >
                      {priceValue !== null ? (
                        <>
                          {selectedYear.length > 1 ? <>{yearKey}: </> : null}
                          <span>{priceValue} c/kWh</span>
                        </>
                      ) : (
                        <span>No data available for {yearKey}</span>
                      )}
                    </p>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default RenderGeneralPriceData;

/*   */
