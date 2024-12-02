"use client"

import React, { useState, useEffect } from "react";

const AdditionalInformation = () => {
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth <= 1024);
    };

    window.addEventListener("resize", handleResize);
    handleResize(); 

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {isSmallScreen ? (
        <div className="bg-[#020817] shadow-lg p-4 mb-4 w-[100%] border border-[#1e293b] rounded-xl">
          <p className="text-sm text-white">
            Hinnat seuraavan päivän hinnat päivittyvät aina 14:05
            <br />
            <br />
            1.9.2024 sähkön hinnan arvolisäprosentti muuttui 24% ={'>'} 25.5%. Muuttamalla
            arvolisäveroprosenttia voit nähdä miten se vaikuttaa kuluvan vuoden hintoihin.
            <br />
            <br />
            Käytetty data on haettu Nord Pooliista.
          </p>
        </div>
      ) : (
        <div className="bg-[#020817] shadow-lg p-4 mb-4 w-full border border-[#1e293b] rounded-xl">
          <p className="text-sm text-white">
            Hinnat seuraavan päivän hinnat päivittyvät aina 14:05
            <br />
            <br />
            1.9.2024 sähkön hinnan arvolisäprosentti muuttui 24% ={'>'} 25.5%. Muuttamalla
            arvolisäveroprosenttia voit nähdä miten se vaikuttaa kuluvan vuoden hintoihin.
            <br />
            <br />
            Käytetty data on haettu Nord Pooliista.
          </p>
        </div>
      )}
    </>
  );
};

export default AdditionalInformation;


/* import React from "react";

const AdditionalInformation = () => {
  return (
    <div className="bg-[#020817] shadow-lg p-4 mb-4 w-[100%] ml-6 border border-[#1e293b] rounded-xl">
      <p className="text-sm text-white">
        Hinnat seuraavan päivän hinnat päivittyvät aina 14:05
        <br></br><br></br>
        14.9.2024 sähkön hinnan arvolisäprosentti muuttui 24% ={'>'} 25.5%. Muuttamalla
        arvolisäveroprosenttia voit nähdä miten se vaikuttaa kuluvan vuoden
        hintoihin. <br></br><br></br>
        Käytetty data on haettu Nord Pooliista.
      </p>
    </div>
  );
};

export default AdditionalInformation;
 */