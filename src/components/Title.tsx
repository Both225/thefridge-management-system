type TitleProps = {
  text: string;
};

export default function Title({ text }: TitleProps) {
  return <p className="text-[2.4rem] font-medium tracking-wide">{text}</p>;
}
