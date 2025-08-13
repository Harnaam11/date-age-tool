import React, { useState } from "react";
import dayjs from "dayjs";

export default function Home() {
  const [birthDate, setBirthDate] = useState("");
  const [ageResult, setAgeResult] = useState(null);

  const [targetDate, setTargetDate] = useState("");
  const [countdownResult, setCountdownResult] = useState(null);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [differenceResult, setDifferenceResult] = useState(null);

  const calculateAge = () => {
    if (!birthDate) return;
    const birth = dayjs(birthDate);
    const now = dayjs();
    const years = now.diff(birth, "year");
    const months = now.diff(birth.add(years, "year"), "month");
    const days = now.diff(birth.add(years, "year").add(months, "month"), "day");
    setAgeResult({ years, months, days });
  };

  const calculateCountdown = () => {
    if (!targetDate) return;
    const target = dayjs(targetDate);
    const now = dayjs();
    const diff = target.diff(now);
    const duration = dayjs.duration(diff);
    setCountdownResult({
      days: duration.days(),
      hours: duration.hours(),
      minutes: duration.minutes(),
      seconds: duration.seconds(),
    });
  };

  const calculateDifference = () => {
    if (!startDate || !endDate) return;
    const start = dayjs(startDate);
    const end = dayjs(endDate);
    const years = end.diff(start, "year");
    const months = end.diff(start.add(years, "year"), "month");
    const days = end.diff(start.add(years, "year").add(months, "month"), "day");
    setDifferenceResult({ years, months, days });
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <div>
        <h2 className="text-xl font-bold">Age Calculator</h2>
        <input
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
          className="border p-2"
        />
        <button onClick={calculateAge} className="ml-2 p-2 bg-blue-500 text-white">
          Calculate
        </button>
        {ageResult && <p>{ageResult.years} years, {ageResult.months} months, {ageResult.days} days</p>}
      </div>

      <div>
        <h2 className="text-xl font-bold">Countdown</h2>
        <input
          type="date"
          value={targetDate}
          onChange={(e) => setTargetDate(e.target.value)}
          className="border p-2"
        />
        <button onClick={calculateCountdown} className="ml-2 p-2 bg-green-500 text-white">
          Countdown
        </button>
        {countdownResult && <p>{countdownResult.days}d {countdownResult.hours}h {countdownResult.minutes}m {countdownResult.seconds}s</p>}
      </div>

      <div>
        <h2 className="text-xl font-bold">Days Between Dates</h2>
        <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="border p-2" />
        <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="border p-2 ml-2" />
        <button onClick={calculateDifference} className="ml-2 p-2 bg-purple-500 text-white">
          Calculate
        </button>
        {differenceResult && <p>{differenceResult.years} years, {differenceResult.months} months, {differenceResult.days} days</p>}
      </div>
    </div>
  );
}
