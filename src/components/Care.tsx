import { peoplePhoto, showPeople } from "../people";
import { Heading, type StoryProps } from "./Common";

const signals = [
  {
    name: "Звук дома",
    personal: "Родные могут позвонить и спросить, всё ли у вас в порядке.",
    meaning: "Звук похож на падение или крик. Сигнал не подтверждает, что произошло.",
    action: "Спросите близкого, всё ли в порядке.",
  },
  {
    name: "Часы за пределами зоны дома",
    personal: "Близкие могут уточнить, где вы и когда вернётесь.",
    meaning: "Часы вне зоны дома. Это не обязательно опасность.",
    action: "Если тревожно, позвоните и уточните, где близкий.",
    short: "Позвоните близкому, если тревожно.",
  },
  {
    name: "Ритм дыхания ночью",
    personal: "Родные могут спросить, как вы себя чувствуете.",
    meaning: "Ритм изменился. Причину сигнал не объясняет.",
    action: "Спросите близкого, как он себя чувствует.",
  },
];

function Signals({ forSelf }: StoryProps) {
  const row = "grid gap-1.5 md:grid-cols-[1fr_1.47fr_1.56fr] md:gap-6";
  return (
    <section id="signals" className="wrap block-pad">
      <Heading
        label="Уведомления"
        title={forSelf ? "Что узнают родные" : "Как понять сигнал"}
        intro={
          forSelf
            ? "По сигналу близкие поймут, когда стоит вам позвонить."
            : "Сигнал — повод узнать, как дела у близкого."
        }
      />
      <div className="my-[1.375rem] lg:my-[1.875rem]">
        <div className={`${row} eyebrow hidden pb-4 md:grid`}>
          <p>Сигнал</p>
          <p>Что это значит</p>
          <p>{forSelf ? "Что могут сделать родные" : "Первый шаг"}</p>
        </div>
        {signals.map(({ name, meaning, action, short, personal }) => (
          <article
            data-reveal="rise"
            key={name}
            className={`${row} border-t border-(--line) py-4 last:pb-0 lg:text-[1.0625rem]/[1.5625rem]`}
          >
            <h3 className="text-[1.375rem]/[1.8125rem] font-bold lg:text-[1.4375rem]">{name}</h3>
            <p className="text-(--body)">{meaning}</p>
            <p className="font-bold">
              {forSelf ? (
                personal
              ) : short ? (
                <>
                  <span className="md:hidden">{short}</span>
                  <span className="hidden md:inline">{action}</span>
                </>
              ) : (
                action
              )}
            </p>
          </article>
        ))}
      </div>
      <p className="text-[0.9375rem]/[1.375rem] text-(--body)">
        При экстренной ситуации обращайтесь в экстренные службы напрямую.
      </p>
    </section>
  );
}

export function Care({ forSelf }: StoryProps) {
  return (
    <>
      <section id="help" className="bg-(--light)">
        <div className={forSelf ? "wrap block-pad pt-0" : "wrap block-pad"}>
          <Heading
            label="Сценарий заботы"
            title={forSelf ? "Когда вам нужна помощь" : "Когда близкому нужна помощь"}
            intro={
              forSelf
                ? "Вы можете позвать родных голосом. А на резкий звук дома Silver AI может отреагировать сам."
                : "Просьба и сигнал — разные ситуации. В обеих важно связаться с человеком."
            }
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:gap-[2vw]">
            <article
              data-reveal="rise"
              className="rounded-[1.125rem] border border-(--line) bg-white px-5 py-4.5 lg:rounded-3xl lg:px-7 lg:py-[1.4375rem]"
            >
              <p className="eyebrow font-medium">01 &nbsp;/&nbsp; Голосовая просьба</p>
              <h3 className="my-2 text-[1.625rem]/[2.0625rem] font-bold lg:text-[2rem]/[2.4375rem]">
                «Помоги мне»
              </h3>
              <p className="copy font-normal">
                {forSelf
                  ? "Скажите эти слова вслух. Колонка ответит вам голосом."
                  : "Близкий произносит просьбу вслух. Колонка отвечает голосом."}
              </p>
              <p className="mt-1.5 border-t border-(--line) pt-3 text-(--brand) lg:text-lg/6">
                {forSelf ? "Колонка поможет вам связаться с родными." : "Поможет связаться с родными."}
              </p>
            </article>
            <article
              data-reveal="rise"
              className="flex flex-col rounded-[1.125rem] bg-(--navy) px-5 py-4.5 text-white lg:rounded-3xl lg:px-7 lg:py-[1.4375rem]"
            >
              <p className="eyebrow font-medium text-(--silver)">02 &nbsp;/&nbsp; Тревожный звук</p>
              <h3 className="my-2 text-[1.625rem]/[2.0625rem] font-bold lg:text-[2rem]/[2.4375rem]">
                Слышен резкий звук
              </h3>
              <p className="copy grow font-normal text-(--silver)">
                Камера или колонка могут распознать звук, похожий на падение или крик.
              </p>
              <p className="mt-1.5 border-t border-white/30 pt-3 lg:text-lg/6">
                {forSelf
                  ? "Родные могут получить уведомление и позвонить вам."
                  : "Близкие могут получить уведомление. Первый шаг — связаться с человеком."}
              </p>
            </article>
          </div>
          <p className="mt-3.5 text-[0.9375rem]/5 font-normal text-(--body) lg:mt-5.5 lg:text-base/[1.375rem]">
            Уведомление не подтверждает падение и не заменяет экстренную помощь.
          </p>
        </div>
      </section>
      <Signals forSelf={forSelf} />
    </>
  );
}

const prompts = [
  ["Выберите, с чего начать", "«О чём тебе хотелось бы поговорить?»"],
  ["Сверьте ожидания", "«Если придёт сигнал, тебе лучше позвонить или предложить помощь?»"],
  ["Договоритесь, кто позвонит", "«Кто позвонит первым, а кто подменит?»"],
];
const selfPrompts = [
  ["Расскажите о своих планах", "«Сначала я хочу попробовать поговорить с колонкой»."],
  ["Объясните, что вам удобно", "«Если получишь уведомление, сначала позвони мне»."],
  ["Выберите, кому позвонить", "«А с кем мне связаться, если ты будешь на работе?»"],
];
const moments = [
  {
    label: "Воспоминания",
    title: "Вспомнить",
    text: "«Давай поговорим о моём первом путешествии»",
    image: "memories",
    icon: (
      <>
        <rect x="4" y="6" width="32" height="28" rx="5" />
        <circle cx="26" cy="14" r="3" />
        <path d="m4 27 9-9 10 10 6-6 7 7" />
      </>
    ),
    alt: "Женщина рассматривает старую фотографию с морского побережья",
  },
  {
    label: "Музыка",
    title: "Подпеть",
    text: "«Эту песню мы пели с друзьями. Давай вспомним её»",
    image: "music",
    icon: (
      <>
        <path d="M14 30V10l19-5v21M14 16l19-5" />
        <ellipse cx="9" cy="31" rx="5" ry="4" />
        <ellipse cx="28" cy="27" rx="5" ry="4" />
      </>
    ),
    alt: "Пожилая пара танцует и подпевает любимой песне",
  },
  {
    label: "Поддержка",
    title: "Обсудить",
    text: "«Волнуюсь перед звонком. Помоги собраться с мыслями»",
    image: "support",
    icon: (
      <path d="M20 32c9 0 16-6 16-14S29 4 20 4 4 10 4 18c0 4 2 7 5 10l-2 8 10-4h3Zm0-7-6-6c-4-5 2-10 6-5 4-5 10 0 6 5Z" />
    ),
    alt: "Женщина с улыбкой слушает собеседника по телефону у окна",
  },
] as const;

export function Audience({ forSelf }: StoryProps) {
  return (
    <>
      <section
        id="audience"
        className={showPeople ? "relative isolate md:grid md:min-h-[42vw] md:items-center" : ""}
      >
        <div
          className={
            showPeople
              ? "wrap md:py-[5vw] md:pl-[49%]"
              : "wrap block-pad grid gap-6 md:grid-cols-[49fr_61fr] md:gap-[8.33%]"
          }
        >
          <div className={showPeople ? "pt-7.5 max-md:min-h-[min(91vw,24.375rem)] md:pt-0" : ""}>
            <p data-reveal="rise" className="eyebrow tracking-widest">
              Для кого
            </p>
            <h2 data-reveal="title" className="headline mt-3.5 lg:mt-6">
              Ближе
              <br />
              друг к другу
            </h2>
            {showPeople && (
              <div
                data-reveal="media"
                className="family-portrait absolute inset-x-0 top-0 -z-10 h-[min(91vw,24.375rem)] md:h-full md:w-[48%]"
              >
                <img
                  {...peoplePhoto("family", 1254)}
                  sizes="(min-width: 768px) 48vw, 100vw"
                  width="1254"
                  height="1254"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover md:object-[55%_48%]"
                  alt="Взрослая дочь обнимает отца, оба смеются"
                />
              </div>
            )}
          </div>
          <div
            className={`divide-y divide-(--line) border-t border-(--line) ${showPeople ? "mt-9 pb-14 md:pb-0 lg:mt-16" : ""}`}
          >
            <article data-reveal="rise" className="pt-4 pb-8 lg:pt-5 lg:pb-10">
              <h3 className="subhead">Людям старшего возраста</h3>
              <p className="copy mt-2 lg:mt-4">
                Жить в своём ритме. Вспоминать, разговаривать и просить о помощи голосом.
              </p>
            </article>
            <article data-reveal="rise" className="pt-4 lg:pt-5">
              <h3 className="subhead">Родным и опекунам</h3>
              <p className="copy mt-2 lg:mt-4">
                Быть на связи и понимать, когда лучше позвонить или предложить помощь.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section id="agreement" className="bg-(--light)">
        <div className="wrap block-pad grid gap-5.5 md:grid-cols-[49fr_61fr] md:gap-[8.33%]">
          <div>
            <Heading
              label="Перед тестированием"
              title={forSelf ? "Что обсудить с родными" : "О чём договориться с близким"}
              intro={
                forSelf
                  ? "Решите вместе, в каких ситуациях вам нужна помощь."
                  : "Начните с того, что важно близкому."
              }
            />
          </div>
          <div className="grid gap-4">
            {(forSelf ? selfPrompts : prompts).map(([title, text]) => (
              <article data-reveal="rise" className="border-t border-(--line) pt-3" key={title}>
                <h3 className="text-[1.3125rem]/[1.6875rem] font-bold lg:text-2xl/[1.875rem]">
                  {title}
                </h3>
                <p className="mt-1 text-[1.0625rem]/[1.5625rem] text-(--body)">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function Moments({ forSelf }: StoryProps) {
  return (
    <section id="moments" className="bg-(--navy) text-white">
      <div className="wrap block-pad">
        <Heading
          dark
          label="Сценарии общения"
          title={forSelf ? "С чего начать разговор" : "Три тёплых момента дня"}
          intro={
            forSelf ? "Выберите любую фразу или начните по-своему." : "Вот как может начаться разговор."
          }
        />
        <div className="triptych mt-7 gap-y-6 lg:mt-10">
          {moments.map(({ label, title, text, image, icon, alt }, i) => (
            <article
              data-reveal="rise"
              key={label}
              className={showPeople ? "" : "border-t border-white/30 pt-5 lg:pt-7"}
            >
              {showPeople ? (
                <img
                  {...peoplePhoto(image, 1619)}
                  sizes="(min-width: 768px) 29vw, 91vw"
                  width="1619"
                  height="971"
                  loading="lazy"
                  decoding="async"
                  alt={alt}
                  className="w-full object-cover mb-4.5 aspect-[342/204] rounded-2xl md:aspect-[380/230] md:rounded-[1.125rem]"
                />
              ) : (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 40 40"
                  className="mb-4 w-10 text-(--silver) lg:w-12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {icon}
                </svg>
              )}
              <p className="eyebrow text-white">
                0{i + 1} &nbsp; / &nbsp; {label}
              </p>
              <h3 className="mt-[0.4375rem] mb-[0.1875rem] text-2xl/[1.875rem] font-bold lg:text-[1.6875rem]/[2.125rem]">
                {title}
              </h3>
              <p className="lg:text-[1.0625rem]/[1.5625rem]">{text}</p>
            </article>
          ))}
        </div>
        <p className="mt-5 text-sm/6 md:hidden">Доступные сценарии можно уточнить перед тестом.</p>
      </div>
    </section>
  );
}
