import React from "react";

function CardStat({ titulo, valor, porcentaje }) {
  return (
    <div className="bg-[#1C2333] p-5 rounded-xl text-white shadow-md">
      <p className="text-gray-400 text-sm">{titulo}</p>

      <h2 className="text-2xl font-bold mt-2">{valor}</h2>

      <p className={`text-sm mt-2 ${porcentaje.includes("+") ? "text-green-400" : "text-red-400"}`}>
        {porcentaje}
      </p>
    </div>
  );
}

export default CardStat;