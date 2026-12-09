import { FiCheckCircle, FiFileText } from "react-icons/fi";

const checklistItems = [
  { title: 'Income details', text: 'Salary or business income earned during the previous year' },
  { title: 'Property details', text: 'Any land, house, plot, or other real estate owned' },
  { title: 'Vehicle details', text: 'Any vehicle or motorcycle registered in your name' },
  { title: 'Bank accounts', text: 'Current or savings account details and balances as of 30 June' },
  { title: 'Shares and bonds', text: 'Any shares or bonds held in companies' },
  { title: 'Investments', text: 'Any investments made during the year' },
  { title: 'Electricity meter', text: 'Any electricity meter registered in your name or used by you' },
  { title: 'Gold holdings', text: 'Any jewellery or bullion owned' },
  { title: 'Loans', text: 'Any loans taken from persons or institutions' },
  { title: 'Committee / ROSCA', text: 'Any committee participation, monthly contribution, and total amount' },
];

export default function ClientInfoChecklist() {
  return (
    <div className="rounded-[1.5rem] border border-lime/25 bg-gradient-to-br from-[#0A2A78] via-[#081E5C] to-[#040B1F] p-6 md:p-8 shadow-[0_12px_30px_rgba(0,0,0,0.14)]">
      <div className="flex flex-col gap-4 lg:items-start">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.24em] text-lime">
            <FiFileText size={13} />
            Client information required
          </div>
          <h3 className="mt-3 font-display text-2xl md:text-3xl font-semibold text-paper leading-tight">
            Kindly provide the following details for your tax return.
          </h3>
          <p className="mt-3 text-sm md:text-base leading-relaxed text-paper/80">
            Please share your answers and any supporting documents you may have, such as salary slips, bank statements, property records, or loan details.
          </p>
        </div>

      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {checklistItems.map((item, index) => (
          <div
            key={item.title}
            className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/8 p-4 text-sm leading-relaxed text-paper/90"
          >
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime/20 text-lime">
              <FiCheckCircle size={15} />
            </span>
            <div className="min-w-0">
              <p className="font-semibold text-paper">{item.title}</p>
              <p className="mt-1 text-paper/80">{item.text}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-sm text-paper/70">
        Please provide the information in a clear and complete manner so we can review your matter efficiently.
      </p>
    </div>
  );
}
