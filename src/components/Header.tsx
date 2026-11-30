type HeaderProps = {
  title: string;
  subtitle: string;
};

function Header({ title, subtitle }: HeaderProps) {

  return (
    <header className="bg-indigo-100 px-6 py-8 text-indigo-900">
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="mt-1 text-indigo-700">{subtitle}</p>
    </header>


  );

}

export default Header;
