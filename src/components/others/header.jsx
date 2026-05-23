import React from "react";

function Header() {
  return (
    <div className="flex m-10 items-end justify-between ">
      <h1 className="text-3xl font-medium text-white ">
        Hello <br /> <spapn>Ayan 👋</spapn>
      </h1>
      <button className="bg-red-500 text-lg fony-medium text-white px-5 py-2 rounded-small">
        Log Out
      </button>
    </div>
  );
}

export default Header;
