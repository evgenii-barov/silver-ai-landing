import { Heading, PhotoPlaceholder } from "./Common";

const signals = [
  {
    name: "Звук дома",
    meaning: "Звук похож на падение или крик. Сигнал не подтверждает, что произошло.",
    action: "Спросите близкого, всё ли в порядке.",
  },
  {
    name: "Часы за пределами зоны дома",
    meaning: "Часы вне зоны дома. Это не обязательно опасность.",
    action: "Если тревожно, позвоните и уточните, где близкий.",
    short: "Позвоните близкому, если тревожно.",
  },
  {
    name: "Ритм дыхания ночью",
    meaning: "Ритм изменился. Причину сигнал не объясняет.",
    action: "Спросите близкого, как он себя чувствует.",
  },
];

function Signals() {
  const row = "grid gap-1.5 md:grid-cols-[1fr_1.47fr_1.56fr] md:gap-6";
  return (
    <section id="signals" className="wrap block-pad">
      <Heading
        label="Уведомления"
        title="Как понять сигнал"
        intro="Сигнал — повод узнать, как дела у близкого."
      />
      <div className="my-[22px] lg:my-[30px]">
        <div className={`${row} eyebrow hidden pb-4 md:grid`}>
          <p>Сигнал</p>
          <p>Что это значит</p>
          <p>Первый шаг</p>
        </div>
        {signals.map(({ name, meaning, action, short }) => (
          <article
            key={name}
            className={`${row} border-t border-(--line) py-4 last:pb-0 lg:text-[17px]/[25px]`}
          >
            <h3 className="text-[22px]/[29px] font-bold lg:text-[23px]">{name}</h3>
            <p className="text-(--body)">{meaning}</p>
            <p className="font-bold">
              {short ? (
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
      <p className="text-[15px]/[22px] text-(--body)">
        При экстренной ситуации обращайтесь в экстренные службы напрямую.
      </p>
    </section>
  );
}

export function Care() {
  return (
    <>
      <section id="help" className="bg-(--light)">
        <div className="wrap pt-[43px] pb-6 lg:pt-[53px] lg:pb-14">
          <Heading
            label="Сценарий заботы"
            title="Когда близкому нужна помощь"
            intro="Просьба и сигнал — разные ситуации. В обеих важно связаться с человеком."
          />
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:gap-6">
            <article className="rounded-[18px] border border-(--line) bg-white px-5 py-[18px] lg:rounded-3xl lg:px-7 lg:py-[23px]">
              <p className="eyebrow font-medium">01 &nbsp;/&nbsp; Голосовая просьба</p>
              <h3 className="my-2 text-[26px]/[33px] font-bold lg:text-[32px]/[39px]">«Помоги мне»</h3>
              <p className="copy font-normal">
                Близкий произносит просьбу вслух. Колонка отвечает голосом.
              </p>
              <p className="mt-1.5 border-t border-(--line) pt-3 text-(--brand) lg:text-lg/6">
                Поможет связаться с родными.
              </p>
            </article>
            <article className="flex flex-col rounded-[18px] bg-(--navy) px-5 py-[18px] text-white lg:rounded-3xl lg:px-7 lg:py-[23px]">
              <p className="eyebrow font-medium text-(--silver)">02 &nbsp;/&nbsp; Тревожный звук</p>
              <h3 className="my-2 text-[26px]/[33px] font-bold lg:text-[32px]/[39px]">
                Слышен резкий звук
              </h3>
              <p className="copy grow font-normal text-(--silver)">
                Камера или колонка могут распознать звук, похожий на падение или крик.
              </p>
              <p className="mt-1.5 border-t border-white/30 pt-3 lg:text-lg/6">
                Близкие могут получить уведомление. Первый шаг — связаться с человеком.
              </p>
            </article>
          </div>
          <p className="mt-3.5 text-[15px]/5 font-normal text-(--body) lg:mt-[22px] lg:text-base/[22px]">
            Уведомление не подтверждает падение и не заменяет экстренную помощь.
          </p>
        </div>
      </section>
      <Signals />
    </>
  );
}

const prompts = [
  ["Выберите, с чего начать", "«О чём тебе хотелось бы поговорить?»"],
  ["Сверьте ожидания", "«Если придёт сигнал, тебе лучше позвонить или предложить помощь?»"],
  ["Договоритесь, кто позвонит", "«Кто позвонит первым, а кто подменит?»"],
];
const moments = [
  ["Воспоминания", "Вспомнить", "«Давай поговорим о моём первом путешествии»"],
  ["Музыка", "Подпеть", "«Эту песню мы пели с друзьями. Давай вспомним её»"],
  ["Поддержка", "Обсудить", "«Волнуюсь перед звонком. Помоги собраться с мыслями»"],
];

export function Audience() {
  return (
    <>
      <section
        id="audience"
        className="relative isolate mx-auto max-w-[1440px] md:grid md:min-h-[min(46.11vw,664px)] md:items-center"
      >
        <div className="wrap md:py-12 md:pl-[43.61%]">
          <div className="pt-[30px] max-md:min-h-[min(91vw,390px)] md:pt-0">
            <p className="eyebrow tracking-widest">Для кого</p>
            <h2 className="headline mt-3.5 lg:mt-6">
              Ближе
              <br />
              друг к другу
            </h2>
            <PhotoPlaceholder className="absolute inset-x-0 top-0 -z-10 h-[min(91vw,390px)] items-end pb-16 md:h-full md:w-[45.4167%] md:items-center md:pb-0" />
          </div>
          <div className="mt-9 divide-y divide-(--line) border-t border-(--line) pb-14 md:pb-0 lg:mt-16">
            <article className="pt-4 pb-8 lg:pt-5 lg:pb-10">
              <h3 className="subhead">Людям старшего возраста</h3>
              <p className="copy mt-2 lg:mt-4">
                Жить в своём ритме. Вспоминать, разговаривать и просить о помощи голосом.
              </p>
            </article>
            <article className="pt-4 lg:pt-5">
              <h3 className="subhead">Родным и опекунам</h3>
              <p className="copy mt-2 lg:mt-4">
                Быть на связи и понимать, когда лучше позвонить или предложить помощь.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section id="agreement" className="bg-(--light)">
        <div className="wrap block-pad grid gap-[22px] md:grid-cols-[49fr_61fr] md:gap-[8.33%]">
          <div>
            <Heading
              label="Перед тестированием"
              title="О чём договориться с близким"
              intro="Начните с того, что важно близкому."
            />
          </div>
          <div className="grid gap-4">
            {prompts.map(([title, text]) => (
              <article className="border-t border-(--line) pt-3" key={title}>
                <h3 className="text-[21px]/[27px] font-bold lg:text-2xl/[30px]">{title}</h3>
                <p className="mt-1 text-[17px]/[25px] text-(--body)">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="moments" className="bg-(--navy) text-white">
        <div className="wrap block-pad">
          <Heading
            dark
            label="Сценарии общения"
            title="Три тёплых момента дня"
            intro="Вот как может начаться разговор."
          />
          <div className="triptych mt-7 gap-y-6 lg:mt-10">
            {moments.map(([label, title, text], i) => (
              <article key={label}>
                <PhotoPlaceholder className="mb-[18px] aspect-[342/204] rounded-2xl md:aspect-[380/230] md:rounded-[18px]" />
                <p className="eyebrow text-white">
                  0{i + 1} &nbsp; / &nbsp; {label}
                </p>
                <h3 className="mt-[7px] mb-[3px] text-2xl/[30px] font-bold lg:text-[27px]/[34px]">
                  {title}
                </h3>
                <p className="lg:text-[17px]/[25px]">{text}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm/6 md:hidden">Доступные сценарии можно уточнить перед тестом.</p>
        </div>
      </section>
    </>
  );
}
