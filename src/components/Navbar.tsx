import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";

const Navbar = () => {
  return (
    <>
      <nav className="">
        <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4">
          <Logo />
          <div className="flex items-center md:order-2 space-x-1 md:space-x-0 rtl:space-x-reverse">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
          <MobileMenu />
        </div>
      </nav>
    </>
  );
};

export default Navbar;
