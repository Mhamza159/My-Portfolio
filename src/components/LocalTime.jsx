import { useEffect, useState } from "react";

const formatKarachiTime = () => {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Karachi",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "--:--";
  }
};

export const LocalTime = ({ className = "" }) => {
  const [time, setTime] = useState(formatKarachiTime);

  useEffect(() => {
    const id = setInterval(() => {
      setTime(formatKarachiTime());
    }, 30000);
    return () => clearInterval(id);
  }, []);

  return <span className={className}>{time} PKT</span>;
};
