import Image from "next/image";
import Link from "next/link";

const Logo = () => {
  return (
    <>
      <Link
        href="https://flowbite.com/"
        className="flex items-center space-x-3 rtl:space-x-reverse"
      >
        <Image
          src="https://flowbite.com/docs/images/logo.svg"
          alt="Flowbite Logo"
          width={32}
          height={32}
          className="h-8 w-auto"
        />
        <span className="self-center text-2xl font-semibold whitespace-nowrap ">
          Flowbite
        </span>
      </Link>
    </>
  );
};

export default Logo;
