// Всё содержимое книги: тексты, подписи к фото, порядок глав.
// Правки контента делаются только здесь — компоненты не трогаем.

import type { BookData } from '../types';

const img = (month: string, n: number) =>
  `./images/${month}/${month}-${n}.jpg`;

export const bookData: BookData = {
  coverTitle: 'Дорога по нашему 2026',
  coverSubtitle: 'Один год. Двенадцать глав. Много нашего.',
  coverButton: 'Открыть нашу историю',

  introParagraphs: [
    'Дианочка, мы с тобой как будто всю жизнь вместе. Этот год был полон трудностей и радостей. Я рад, что мы провели его вместе. А сейчас можешь приступить в путь.',
  ],

  chapters: [
    {
      id: 'january',
      monthName: 'Январь',
      seasonLabel: 'Зима',
      theme: 'winter',
      layout: 'editorial',
      paragraphs: [
        'Январь начался с Москвы: мы гуляли по зимнему городу — тихому, светящемуся, нашему.',
        'А потом был мой день рождения — и ты была рядом с моей семьёй. Это лучшее, что может случиться с днём рождения.',
      ],
      photos: [
        { src: img('january', 1), caption: 'Москва, январская ночь', size: 'hero' },
        { src: img('january', 2), caption: '3 медведя в галерее', size: 'mid' },
      ],
    },
    {
      id: 'february',
      monthName: 'Февраль',
      seasonLabel: 'Зима',
      theme: 'winter',
      layout: 'editorial',
      paragraphs: [
        'Февраль — твой день рождения. Я очень хочу, чтобы он был тёплым и светлым.',
        'Но этот месяц не совсем так прошёл, как мне хотелось. Если я где-то был неправ — прости меня, зайка.',
        'Зато история с кальяном останется нашей смешной легендой этого месяца.',
      ],
      photos: [
        { src: img('february', 1), caption: 'Тебе он понравился', size: 'mid' },
        { src: img('february', 2), caption: 'Тот самый кальян', size: 'mid' },
      ],
    },
    {
      id: 'march',
      monthName: 'Март',
      seasonLabel: 'Весна',
      theme: 'spring',
      layout: 'editorial',
      paragraphs: [
        'В марте я впервые попробовал твой Сан-Себастьян. Я считаю его лучшим.',
        'Потом был наш год вместе — и маленький торт, и мы.',
        'Мы ходили в Магнит даже тогда, когда это было вверх в гору и далеко.',
        '«Хоть и в лестницу, хоть и далеко, зато вместе»',
      ],
      photos: [
        { src: img('march', 1), caption: 'Тот самый Сан-Себастьян', size: 'hero' },
      ],
    },
    {
      id: 'april',
      monthName: 'Апрель',
      seasonLabel: 'Весна',
      theme: 'spring',
      layout: 'album',
      paragraphs: [
        'В апреле мы переехали из квартиры. Интернета не стало — зато всё остальное стало лучше.',
        'Споры стали реже. Нервы — от универа (я почти не ходил), а домашние битвы за стиральную машину, холодильник и чайник — это уже наша бытовая комедия.',
        'Твои трайфлы были отличными.',
        '«Ты права, зайка»',
      ],
      photos: [
        { src: img('april', 1), caption: 'Переезд: коробки и пустые полки', size: 'hero' },
        { src: img('april', 2), caption: 'Тот самый чайник', size: 'small' },
        { src: img('april', 3), caption: 'Трайфлы', size: 'mid' },
      ],
    },
    {
      id: 'may',
      monthName: 'Май',
      seasonLabel: 'Весна',
      theme: 'spring',
      layout: 'editorial',
      paragraphs: [
        'Май — курсач. Ты помогла мне, и это было по-настоящему ценно.',
        'А ещё ты нарисовала очень крутого Молнию Маквина. Я до сих пор смотрю на этот рисунок с улыбкой.',
      ],
      photos: [
        { src: img('may', 2), caption: 'Молния Маквин — твой шедевр', size: 'hero' },
        { src: img('may', 1), caption: 'Наши 0.2%, 0.5%, 1% и 1.5%', size: 'mid' },
      ],
    },
    {
      id: 'june',
      monthName: 'Июнь',
      seasonLabel: 'Лето',
      theme: 'summer',
      layout: 'album',
      paragraphs: [
        'Июнь. У твоих родителей жила Буся — и это было отдельное приключение месяца.',
        'Физику я завалил. Обидно, но не конец.',
        'Зато был Руки Вверх! Ты поддерживала меня, а ещё у тебя была практика, на которую ты ходила по утрам. Умничка моя.',
      ],
      photos: [
        { src: img('june', 2), caption: 'Руки Вверх', size: 'strip' },
        { src: img('june', 1), caption: 'Буся', size: 'mid' },
        { src: img('june', 3), size: 'small' }, // назначение фото неочевидно — оставляем без подписи
      ],
    },
    {
      id: 'july',
      monthName: 'Июль',
      seasonLabel: 'Лето',
      theme: 'summer',
      layout: 'album',
      paragraphs: [
        'Июль — бравлик, стажировка и ощущение настоящего лета.',
        'Мы вместе болели за Месси и пошли в кино на финальный матч.',
      ],
      photos: [
        { src: img('july', 2), caption: 'Мы болели за Месси', size: 'hero' },
        { src: img('july', 1), caption: 'Бравлик', size: 'small' },
        { src: img('july', 3), caption: 'моя практика', size: 'mid' },
      ],
    },
    {
      id: 'august',
      monthName: 'Август',
      seasonLabel: 'Море',
      theme: 'sea',
      layout: 'feature',
      special: 'sea',
      paragraphs: [
        'Август — самый важный месяц нашего года. Первая поездка к морю вместе.',
        'Мы проснулись с видом на горы, купались, ты научилась плавать, гуляли вечером. Самый живой и активный месяц.',
      ],
      photos: [
        { src: img('august', 1), caption: 'Вид с балкона на горы', size: 'hero' },
        { src: img('august', 2), caption: 'Пляж', size: 'mid' },
        { src: img('august', 3), caption: 'Попробовали напиточки', size: 'mid' },
        { src: img('august', 5), caption: 'В Сочи парк сгоняли', size: 'mid' },
        { src: img('august', 8), caption: 'Мы и весь город под нами', size: 'mid' },
        { src: img('august', 6), caption: 'Сочи-парк лучшее фото', size: 'small' },
        { src: img('august', 4), caption: 'Твой десертик', size: 'small' },
        { src: img('august', 7), caption: 'Закопал тебя', size: 'small' },
        { src: img('august', 9), caption: 'Мило валялись', size: 'small' },
        { src: img('august', 10), caption: 'Последний денек там', size: 'small' },
      ],
    },
    {
      id: 'september',
      monthName: 'Сентябрь',
      seasonLabel: 'Осень',
      theme: 'autumn',
      layout: 'editorial',
      paragraphs: [
        'Сентябрь — возвращение к обычной жизни после моря и лета. Резко, но мы справились.',
        'Roblox, я переустановил Windows для тебя — и жизнь снова пошла своим чередом.',
      ],
      photos: [
        { src: img('september', 1), caption: 'Тупо ты выбирала скин', size: 'mid' },
      ],
    },
    {
      id: 'october',
      monthName: 'Октябрь',
      seasonLabel: 'Осень',
      theme: 'autumn',
      layout: 'editorial',
      paragraphs: [
        'В октябре ты обогнала меня по кубкам в Brawl Stars. Столько праймов — я тобой горжусь.',
        'Мы вместе доставляли Wildberries и играли в теннис.',
        '«Умничка моя»',
      ],
      photos: [
        { src: img('october', 1), caption: 'Ты близко к 30к кубков', size: 'hero' },
        { src: img('october', 2), caption: 'Доставляли ВБ вместе', size: 'mid' },
      ],
    },
    {
      id: 'november',
      monthName: 'Ноябрь',
      seasonLabel: 'Осень',
      theme: 'autumn',
      layout: 'album',
      paragraphs: [
        'Ты купила ноутбук. Мы выбирали его вместе; ты немного боялась, но всё сложилось хорошо.',
        'Мы наконец поиграли в PUBG и Sims со всеми дополнениями.',
        'А ещё ты помогала мне с университетскими отработками — я из-за них нервничал (иногда ловлю себя на этом).',
        'Букет был зимний, а история про тюль, гирлянду и крючки — отдельное приключение.',
      ],
      photos: [
        { src: img('november', 4), caption: 'Зимний букетик твой)', size: 'hero' },
        { src: img('november', 2), caption: 'Отработочки', size: 'mid' },
        { src: img('november', 1), caption: 'Симс на новом ноуте', size: 'small' },
        { src: img('november', 3), caption: 'Красивая гирлянда', size: 'small' },
      ],
    },
    {
      id: 'december',
      monthName: 'Декабрь',
      seasonLabel: 'Зима',
      theme: 'winter-end',
      layout: 'album',
      paragraphs: [
        'Декабрь — Stardew Valley с модами. Мне очень нравится играть в неё с тобой.',
        'Мы наконец повесили шторы. Ты была права — с ними намного лучше.',
        'И я смог подарить тебе розу. Мне она нравится, и, кажется, тебе тоже.',
        'Ты снова приготовила сан-себастьян — и это было великолепно.',
      ],
      photos: [
        { src: img('december', 1), caption: 'Наша ферма в Stardew Valley', size: 'strip' },
        { src: img('december', 3), caption: 'Роза для тебя', size: 'hero' },
        { src: img('december', 2), caption: 'Новогодний вайб', size: 'mid' },
        { src: img('december', 4), caption: 'Ещё один твой Сан-Себастьян', size: 'small' },
      ],
    },
  ],

  letterParagraphs: [
    'Спасибо за этот год.',
    'Именно в нем я начал понимать, что хочу от жизни просто быть с тобой рядом и наслаждаться ей вместе с тобой.',
    'Мне стали немного безразличны некоторые проблемы. Они временны, а мы с тобой любим друг друга больше, чем они нам мешают.',
  ],

  postscript: 'И я хочу, чтобы впереди у нас было ещё много таких лет. Твой зайка ♡',
  closingLine: 'Конец 2026 года. Но не нашей истории.',
};