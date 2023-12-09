import { useTranslations } from '../i18n/utils'

const t = useTranslations('ru');

export const priceData = {
  fl: {
    header: t('pricing.fl.header'),
    subheader: t('pricing.fl.subheader'),
    card: {
      free: {
        title: 'Бесплатно',
        price: '0 ₽',
        changeDataSub: 'Подписка на изменение - 1',
        download: 'Скачивание данных: Нет', 
      },
      start: {
        title: '1 ДЕНЬ',
        price: '89 ₽',
        changeDataSub: 'Подписка на изменение - 1',
        download: 'Скачивание данных: Да', 
      },
      business: {
        title: '1 МЕСЯЦ',
        price: '350 ₽',
        changeDataSub: 'Подписка на изменение - 5',
        download: 'Скачивание данных: Да', 
      },
      enterprise: {
        title: '6 МЕСЯЦЕВ',
        price: '1900 ₽',
        changeDataSub: 'Подписка на изменение - 50',
        download: 'Скачивание данных: Да', 
      },
      year: {
        title: '12 МЕСЯЦЕВ',
        price: '3600 ₽',
        changeDataSub: 'Подписка на изменение - 100',
        download: 'Скачивание данных: Да', 
      },
    },
  },
  ul: {
    header: t('pricing.ul.header'),
    subheader: t('pricing.ul.subheader'),
    card: {
      free: {
        title: 'Бесплатно',
        price: '0 ₽',
        changeDataSub: 'Подписка на изменение - 1',
        download: 'Скачивание данных: Нет', 
      },
      start: {
        title: '1 МЕСЯЦ',
        price: '1000 ₽',
        changeDataSub: 'Подписка на изменение - 5',
        download: 'Скачивание данных: Да', 
      },
      business: {
        title: '1 МЕСЯЦ',
        price: '4000 ₽',
        changeDataSub: 'Подписка на изменение - 5',
        download: 'Скачивание данных: Да', 
      },
      enterprise: {
        title: '6 МЕСЯЦЕВ',
        price: '8000 ₽',
        changeDataSub: 'Подписка на изменение - 50',
        download: 'Скачивание данных: Да', 
      },
      year: {
        title: '12 МЕСЯЦЕВ',
        price: '14000 ₽',
        changeDataSub: 'Подписка на изменение - 100',
        download: 'Скачивание данных: Да', 
      },
    },
  },
}
