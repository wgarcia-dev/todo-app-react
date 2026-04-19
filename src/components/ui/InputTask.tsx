type Props = {
  placeholder: string;
  className?: string;
  name: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
};

export function InputTask({
  placeholder,
  className,
  name,
  value,
  onChange,
  disabled,
}: Props) {
  return (
    <input
      className={`bg-purple-v2 placeholder:font-bold placeholder:text-gray-400/85 px-5 py-2.5 outline-0 border-0 text-white ${className}`}
      name={name}
      type="text"
      placeholder={placeholder}
      required
      value={value}
      onChange={onChange}
      disabled={disabled}
      pattern=".*\S.*"
    />
  );
}
