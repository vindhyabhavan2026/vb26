type Props = {
  size?: number;
  className?: string;
  "aria-hidden"?: boolean;
};

export default function GmbIcon({ size = 18, className, ...rest }: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...rest}
    >
      <path d="M3 4h18l-1.2 4.2a2.5 2.5 0 0 1-4.8.2 2.5 2.5 0 0 1-4.8 0 2.5 2.5 0 0 1-4.8 0 2.5 2.5 0 0 1-4.8-.2L3 4z" />
      <path d="M4 11.5a3.5 3.5 0 0 0 3.5-1.1 3.5 3.5 0 0 0 4.5 0 3.5 3.5 0 0 0 4.5 0 3.5 3.5 0 0 0 3.5 1.1V20a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1v-8.5z" />
    </svg>
  );
}
