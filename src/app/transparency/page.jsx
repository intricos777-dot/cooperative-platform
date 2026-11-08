// src/app/transparency/page.jsx
export default function Transparency(){
  return (
    <main style={{padding:24,fontFamily:'sans-serif'}}>
      <h1>Transparency Dashboard</h1>
      <section><h2>Fee Schedule</h2><ul>
        <li>Crypto spot: partner spread only (disclosed)</li>
        <li>Bonds: 0.10% flat</li>
        <li>FX: 0.05% flat</li>
      </ul></section>
      <section><h2>Audit Reports</h2><p>Quarterly reports published here + emailed to members.</p></section>
      <section><h2>Member Voting</h2><p>Governance proposals and vote tallies.</p></section>
    </main>
  );
}
