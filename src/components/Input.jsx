const Input = ({ ...props }) => {
  return (
    <input
      {...props}
      className={`
        w-full rounded-lg border border-violet-200
        bg-white px-3 py-2 text-slate-700
        outline-none transition
        focus:border-violet-400 focus:ring-2 focus:ring-violet-200
        dark:border-violet-900/40
        dark:bg-[#211D35] dark:text-violet-50
        dark:focus:border-violet-400
        dark:focus:ring-violet-400/20
        ${props.className || ""}
      `}
    />
  );
};

export default Input;