
import {useTranslations} from 'next-intl';

export default function Home() {
  const t = useTranslations('Home');
  return (
    <>
      <div className="m-24 flex items-center justify-center  transition-all duration-300">
        <div className=" text-center space-y-10">
          <h1 className="text-6xl font-semibold">{t('title')}</h1>
         <p>{t('description')}</p>
        </div>
      </div>
    </>
  );
}
