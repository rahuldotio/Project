import React, { useEffect, useState } from "react";

const Name = ({ name }) => {
  const [displayName, setDisplayName] = useState("");

  useEffect(() => {
    const text = name?.trim() || "";
    let index = 0;

    setDisplayName("");

    const interval = setInterval(() => {
      setDisplayName(text.slice(0, index + 1));
      index++;

      if (index >= text.length) {
        clearInterval(interval);
      }
    }, 150);

    return () => clearInterval(interval);
  }, [name]);

  return (
    <span className="text-[#C8F402]">
      {displayName}
      {/* <span className="animate-pulse">|</span> */}
    </span>
  );
};

export default Name;
