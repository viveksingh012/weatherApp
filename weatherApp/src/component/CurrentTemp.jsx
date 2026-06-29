import React, { useEffect, useState } from "react";

const date = new Date().toLocaleString("en-US", {
  day: "numeric",
  month: "long",
});

function CurrentTemp() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);
  return (
    <div className="current-temp">
      <h1>{time}</h1>
      <h1>{date}</h1>
    </div>
  );
}
export default CurrentTemp;
