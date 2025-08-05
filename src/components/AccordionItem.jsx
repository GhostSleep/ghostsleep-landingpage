import React from "react";

export default function AccordionItem({ question, answer }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="border-b border-primary pb-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left text-ghostwhite text-lg font-semibold"
      >
        {question}
      </button>
      {open && <p className="text-sm text-text mt-2">{answer}</p>}
    </div>
  );
}
