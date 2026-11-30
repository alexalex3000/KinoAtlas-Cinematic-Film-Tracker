import { Actor } from "./types";
import { MOCK_FILMS } from "@/entities/film/model/constants";

const AVATARS = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBG-2qttZXNtSLGM7qDSu8LkkeBNHIXv0gbUa0rIHJtjrICSm6L0x3X9c0hLi_rXYUskQN0kNbopzZ4noggb5mDF84obRWEJgq7eDsJ1bkM5J0fSj3loWP4CndxtCHuavjHI-O_uvB_VGPUXqwPdKFl18AidMoZbxQoC5ifhmCpY1wtUeWGTgK1CKiUH0qHzs0avBPcQwh-hKWnoSBFZy9p4ABiS8aCkqQ-8cKlgtGD",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCbh4BpoumdCr7MOUGb1tB150IR-T5I4AJsWgtfCSx24uSPyi9-Px-ZudbFKQyDcWSBlKSZBDyIl7Imnqn5Zhb16KR4vjCtzJnjlgnDvUrlz8WcleL0oBLH1Lx_C6Gxo1VoUMqCvl3XwixUnAKpb7KS_QjtvbUm1kw8y09e_JGLLS8uWV1XEQRlqvEqp1ETsFtDVAqBKsfRG6Dv9_oy_g_fVrARbllTXSt0ArU8KrjZ",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDkVxcmAhgFymXH4cjLxPScQT3glnjhYq1zh8ceddIKmoe0CVI2Vkb7dH5bneRh2sCNpVCYUehBx7JXPOgH0WmKo2XLEk0pnmbeWUHicJIpkMMQeySZsZhQSLqbFECiphVOlbl8WVHgm9B0EC4tL1PJJ51-Gi5KDk9e9HVDkjq8CIfyYMlLAfmcaHIRfCn6boA-aOhgMUK7kmeC3FSUuPqlqoJjqZb_i88FPX_F4oYu",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAqi1ZuAl29QEd7YX3UT-TI9m4UxeewZunrxH1tmDfHVdepEeAWg_iHffrbI-_9KUuxGBqTRUZ583r4cUoZq7yWtbDnfzSyoueMsbj1nHu7Wwl7h_qO5futMThhik3kBsxgZncFh_Bu-36tTLaOpV3gjAZS_XN5D4Bktk-Eb8PZvqjoP7GMqAIE6SMONXApdSjZDqjoQWKbrnS0CCOrQbB_otn0MlAM6IElTkTPhPwX",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBDDUoRY-QIzTf6J5rSF-ZGtoSnKtoFT6EZGwKiz2UIH7gjU3j6onNM_m_9ag2mHsFDQ41mUui0S0WNi50bAr20beqNm_XWWrgHizmnnQGK3FM8YtBtYE43sJpZAGKb9EsZCivphRu2GlvNuzFgvqawGTUpU8jDB6joH0XqmM8h-UBHy655z3RVBLZiCJXc946MVlYNNKY-CJ0Gocw6mJmzIW4HrmOaNqRoKl217u1r",
];

const RAW_ACTORS = [
    ["Леонардо", "ДиКаприо", "1974-11-11", "Лос-Анджелес, США", 9.2, 5, 10],
    ["Киллиан", "Мёрфи", "1976-05-25", "Корк, Ирландия", 8.9, 5, 8],
    ["Райан", "Гослинг", "1980-11-12", "Лондон, Канада", 8.8, 5, 7],
    ["Ана", "де Армас", "1988-04-30", "Гавана, Куба", 8.3, 4, 5],
    ["Тимоти", "Шаламе", "1995-12-27", "Нью-Йорк, США", 8.5, 4, 6],
    ["Зендея", "Коулман", "1996-09-01", "Окленд, США", 8.1, 4, 4],
    ["Эмма", "Стоун", "1988-11-06", "Скоттсдейл, США", 8.7, 5, 6],
    ["Джейк", "Джилленхол", "1980-12-19", "Лос-Анджелес, США", 8.6, 5, 7],
    ["Хоакин", "Феникс", "1974-10-28", "Сан-Хуан, Пуэрто-Рико", 9.0, 5, 8],
    ["Роберт", "Паттинсон", "1986-05-13", "Лондон, Великобритания", 8.4, 4, 6],
    ["Уиллем", "Дефо", "1955-07-22", "Эпплтон, США", 8.8, 5, 9],
    ["Мадс", "Миккельсен", "1965-11-22", "Копенгаген, Дания", 8.9, 5, 7],
    ["Кейт", "Бланшетт", "1969-05-14", "Мельбурн, Австралия", 9.1, 5, 8],
    ["Оскар", "Айзек", "1979-03-09", "Гватемала", 8.5, 4, 6],
    ["Флоренс", "Пью", "1996-01-03", "Оксфорд, Великобритания", 8.4, 4, 5],
    ["Кристиан", "Бэйл", "1974-01-30", "Хаверфордуэст, Великобритания", 9.0, 5, 9],
    ["Мэттью", "Макконахи", "1969-11-04", "Ювалде, США", 8.7, 5, 7],
    ["Эмили", "Блант", "1983-02-23", "Лондон, Великобритания", 8.3, 4, 6],
    ["Бенисио", "дель Торо", "1967-02-19", "Сан-Херман, Пуэрто-Рико", 8.6, 4, 5],
    ["Ребекка", "Фергюсон", "1983-10-19", "Стокгольм, Швеция", 8.2, 4, 5],
    ["Харрисон", "Форд", "1942-07-13", "Чикаго, США", 8.8, 5, 8],
    ["Брэд", "Питт", "1963-12-18", "Шони, США", 8.7, 5, 9],
    ["Марго", "Робби", "1990-07-02", "Далби, Австралия", 8.4, 4, 6],
    ["Том", "Харди", "1977-09-15", "Лондон, Великобритания", 8.6, 5, 7],
    ["Скарлетт", "Йоханссон", "1984-11-22", "Нью-Йорк, США", 8.3, 4, 7],
    ["Сон", "Кан Хо", "1967-01-17", "Кимхэ, Южная Корея", 8.9, 5, 6],
    ["Сандра", "Хюллер", "1978-04-30", "Зуль, Германия", 8.5, 4, 4],
    ["Барри", "Кеоган", "1992-10-18", "Дублин, Ирландия", 8.2, 4, 5],
    ["Педро", "Паскаль", "1975-04-02", "Сантьяго, Чили", 8.3, 4, 5],
    ["Пол", "Мескал", "1996-02-02", "Мейнут, Ирландия", 8.4, 4, 4],
] as const;

export const mockActors: Actor[] = RAW_ACTORS.map(
    ([name, surname, birthDate, birthPlace, rating, starRating, filmCount], index) => ({
        id: `actor-${index + 1}`,
        name,
        surname,
        avatar: AVATARS[index % AVATARS.length],
        birthDate: new Date(birthDate),
        birthPlace,
        bio: `${name} ${surname} — актёр кино и театра.`,
        professions: ["Актёр"],
        rating,
        starRating,
        films: MOCK_FILMS.slice(0, filmCount),
    })
);