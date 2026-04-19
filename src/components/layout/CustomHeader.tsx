type Props = {
  title: string;
};

export function CustomHeader({ title }: Props) {
  return (
    <header>
      <h2 className="text-white text-3xl text-center tracking-wider font-semibold font-saira-stencil mt-4">
        {title}
      </h2>
    </header>
  );
}
