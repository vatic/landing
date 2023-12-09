import { useTranslations } from '../i18n/utils'

const t = useTranslations('ru');

export const priceData = {
  fl: {
    header: t('pricing.fl.header'),
    subheader: t('pricing.fl.subheader'),
    card: {
      free: {
        title: 'Free',
        price: 'Бесплатно',
        dataAccessSubscribtion: 'Скачивание данных: Нет', 
      },
      start: {
        title: 'Start',
        price: '400 ₽',
        dataAccessSubscribtion: 'Скачивание данных: Да', 
      },
    },
  },
  ul: {
    header: t('pricing.ul.header'),
    subheader: t('pricing.ul.subheader'),
    card: {
      free: {
        title: 'Free',
        price: 'Бесплатно',
        dataAccessSubscribtion: 'Скачивание данных: Нет', 
      },
      start: {
        title: 'Start',
        price: '600 ₽',
        dataAccessSubscribtion: 'Скачивание данных: Да', 
      },
    },
  },
}
