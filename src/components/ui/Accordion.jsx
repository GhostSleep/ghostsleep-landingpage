import { useState } from "react";

export function Accordion({ children }) {
  return <div className="space-y-6">{children}</div>;
}

export function AccordionItem({ trigger, children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-primary pb-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left text-ghostwhite text-lg font-semibold focus:outline-none"
      >
        {trigger}
      </button>
      {open ? (
        <div className="mt-2 text-sm text-text">{children}</div>
      ) : null}
    </div>
  );
}
