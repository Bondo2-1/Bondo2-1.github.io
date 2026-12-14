"use client";

import { useRef, useState } from "react";
import { PlayIcon, XIcon } from "@phosphor-icons/react/ssr";

const offers = [
  { name: "Demo Bank A", minimum: 5000, rate: 5.2, months: 2 },
  { name: "Demo Bank B", minimum: 8000, rate: 4.5, months: 1 },
  { name: "Demo Bank C", minimum: 10000, rate: 5.6, months: 6 },
  { name: "Demo Bank D", minimum: 15000, rate: 3.9, months: 3 },
];

export function BankDemo() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [salary, setSalary] = useState(12000);
  const [priority, setPriority] = useState("rate");
  const eligible = offers.filter(bank => bank.minimum <= salary)
    .sort((a, b) => priority === "rate" ? a.rate - b.rate : b.months - a.months);
  return (
    <>
      <button className="btn btn--primary interactive" onClick={() => dialog.current?.showModal()}>
        Try bank comparison <PlayIcon size={18} aria-hidden="true" />
      </button>
      <dialog className="bank-demo" ref={dialog} aria-labelledby="bank-title">
        <button className="dismiss" aria-label="Close comparison" onClick={() => dialog.current?.close()}><XIcon size={22} aria-hidden="true" /></button>
        <h3 id="bank-title">Compare banks</h3>
        <p>Fictional banks, rates and rules. This example checks salary only.</p>
        <label>Monthly salary
          <select value={salary} onChange={event => setSalary(Number(event.target.value))}>
            {[4000, 6000, 9000, 12000, 18000].map(value => <option key={value} value={value}>{value.toLocaleString("en-US")} AED</option>)}
          </select>
        </label>
        <label>Sort eligible banks by
          <select value={priority} onChange={event => setPriority(event.target.value)}>
            <option value="rate">Lowest rate</option>
            <option value="deferral">Longest deferral</option>
          </select>
        </label>
        <div role="status">
          {eligible.length ? <>
            <p>Top match <strong>{eligible[0].name}</strong></p>
            <table>
              <thead><tr><th>Bank</th><th>Rate</th><th>Deferral</th></tr></thead>
              <tbody>{eligible.map(bank => <tr key={bank.name}><td>{bank.name}</td><td>{bank.rate}%</td><td>{bank.months} mo.</td></tr>)}</tbody>
            </table>
          </> : <p>No match. The lowest sample salary requirement is 5,000 AED.</p>}
        </div>
      </dialog>
    </>
  );
}
