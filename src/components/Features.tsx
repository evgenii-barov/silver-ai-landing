import camera from "../assets/upscaled/camera.webp";
import speaker from "../assets/upscaled/speaker.webp";
import watch from "../assets/upscaled/watch.webp";
import zone from "../assets/zone.svg";
import zoneSmall from "../assets/zone-mobile.svg";
import rhythm from "../assets/rhythm.svg";
import rhythmSmall from "../assets/rhythm-mobile.svg";
import { Heading, type StoryProps } from "./Common";

const products = [
  {
    image: speaker,
    personal: "Поговорите о том, что вам интересно, или попросите помочь связаться с родными.",
    label: "Дома · разговор",
    title: "Колонка",
    description: "Можно просто поговорить или попросить о помощи. Достаточно обратиться голосом.",
  },
  {
    image: watch,
    personal: "Наденьте часы на прогулку. Так близкие смогут узнать, где вы.",
    label: "На прогулке · часы",
    title: "Часы",
    description:
      "Вы можете узнать, где близкий, и получить уведомление, если он выйдет за пределы зоны дома.",
  },
  {
    image: camera,
    personal:
      "Если дома раздастся звук, похожий на падение или крик, родные могут получить уведомление.",
    label: "Дома · звук",
    title: "Камера",
    description:
      "Может распознать звук, похожий на падение или крик. Близкие могут получить уведомление.",
  },
];

function Reminder({ forSelf }: StoryProps) {
  const fields = [
    ["Для чего", "Пояснение к назначению"],
    ["Когда", "Время по схеме врача"],
    ["Сколько", "Доза из назначения"],
  ];
  return (
    <section id="medicine" className="wrap block-pad grid gap-7 md:grid-cols-2 md:gap-[6%]">
      <div>
        <p data-reveal="rise" className="eyebrow tracking-widest">
          Приём лекарств
        </p>
        <h2 data-reveal="title" className="headline mt-4.5">
          Только по
          <br />
          назначению врача.
        </h2>
      </div>
      <div>
        <p data-reveal="copy" className="lead">
          {forSelf
            ? "В напоминании вы увидите время приёма и дозу из назначения врача. Когда примете лекарство, это можно отметить."
            : "Близкий может свериться с назначением врача и отметить, что принял лекарство."}
        </p>
        <div
          data-reveal="detail"
          className="mt-5 rounded-[1.125rem] border border-(--line) bg-(--light) px-[1.0625rem] py-[0.9375rem] text-(--navy) lg:mt-6 lg:rounded-[1.375rem] lg:px-[1.3125rem]"
        >
          <p className="eyebrow leading-4">Пример напоминания</p>
          <h3 className="my-1.5 text-xl/[1.625rem] font-bold lg:text-2xl">Приём лекарства</h3>
          <dl>
            {fields.map(([name, value]) => (
              <div
                key={name}
                className="grid grid-cols-[27%_1fr] border-t border-(--brand)/20 py-1.5 text-sm/5 lg:grid-cols-[24%_1fr]"
              >
                <dt className="font-bold">{name}</dt>
                <dd className="lg:text-[0.9375rem]">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3.5 rounded-lg bg-(--tint) px-3 py-1.5 text-sm/5 font-bold text-(--brand)">
            Приём можно отметить
          </p>
        </div>
      </div>
    </section>
  );
}

function Location({ forSelf }: StoryProps) {
  return (
    <section id="location" className="bg-(--brand) text-white">
      <div className="wrap block-pad grid items-center gap-5 md:grid-cols-2 md:gap-[7%]">
        <div className="md:order-last">
          <p data-reveal="rise" className="eyebrow tracking-widest text-white">
            На прогулке &nbsp; / &nbsp; Часы
          </p>
          <h2 data-reveal="title" className="display mt-3.5 md:mt-6">
            {forSelf ? (
              <>
                Я на
                <br />
                прогулке
              </>
            ) : (
              <>
                Где сейчас
                <br />
                близкий?
              </>
            )}
          </h2>
          <p data-reveal="copy" className="lead mt-4 text-white lg:mt-7">
            {forSelf
              ? "Наденьте часы, когда идёте гулять. Близкие смогут узнать, где вы, и получить уведомление, если вы выйдете за пределы зоны дома."
              : "По часам вы можете узнать, где сейчас близкий. Если он выйдет за пределы зоны дома, вам может прийти уведомление."}
          </p>
          <p data-reveal="detail" className="caption mt-2 text-white">
            Условное изображение часов
          </p>
        </div>
        <div className="grid items-center justify-items-center gap-4 md:grid-cols-[55%_45%] md:gap-0">
          <img
            data-reveal="media"
            src={watch}
            width="1335"
            height="1178"
            alt=""
            loading="lazy"
            className="aspect-[342/176] w-full rounded-[1.0625rem] object-cover object-[center_45%] md:aspect-[385/340] md:w-[122.6%] md:max-w-none md:justify-self-start md:rounded-3xl"
          />
          <picture data-reveal="detail" className="z-10 w-[91.23%] md:w-full md:translate-y-[5%]">
            <source media="(max-width: 767px)" srcSet={zoneSmall} />
            <img
              src={zone}
              className="aspect-[312/81] w-full md:aspect-[257/264]"
              alt="Условная схема: близкий находится за пределами зоны дома"
              loading="lazy"
            />
          </picture>
        </div>
      </div>
    </section>
  );
}

function HomeSounds({ forSelf }: StoryProps) {
  return (
    <section
      id="sounds"
      className="wrap block-pad grid content-center gap-6 md:grid-cols-[1fr_0.95fr] md:grid-rows-[auto_auto] md:gap-x-[7%]"
    >
      <div>
        <p data-reveal="rise" className="eyebrow tracking-widest">
          Звуки дома &nbsp; / &nbsp; Камера и колонка
        </p>
        <h2 data-reveal="title" className="headline mt-3.5 md:mt-[1.0625rem]">
          Тревожный
          <br />
          звук дома
        </h2>
        <p data-reveal="copy" className="lead mt-2.5 lg:mt-4.5">
          {forSelf
            ? "Если камера или колонка услышат звук, похожий на падение или крик, ваши родные могут получить уведомление и позвонить вам."
            : "Если камера или колонка распознают звук, похожий на падение или крик, вам может прийти уведомление."}
        </p>
      </div>
      <figure data-reveal="media" className="self-center md:col-start-2 md:row-span-2 md:row-start-1">
        <div className="close-up overflow-clip rounded-3xl">
          <img
            src={camera}
            width="1430"
            height="1100"
            alt=""
            loading="lazy"
            className="aspect-[342/170] w-full object-cover object-top md:aspect-[471/362]"
          />
        </div>
        <figcaption className="caption mt-1.5">Условное изображение камеры</figcaption>
      </figure>
      <aside
        data-reveal="detail"
        className="grid gap-1 self-start rounded-[0.875rem] border border-(--brand)/20 bg-(--light) px-4 py-3 text-(--navy)"
      >
        <p className="eyebrow leading-4">{forSelf ? "Что увидят родные" : "Пример уведомления"}</p>
        <p className="text-lg/6 font-bold lg:text-xl/[1.5625rem]">
          Дома слышен звук, похожий на падение
        </p>
        <p className="text-sm/[1.1875rem] lg:text-[0.9375rem]/5">
          Свяжитесь с близким, чтобы узнать, всё ли в порядке.
        </p>
      </aside>
    </section>
  );
}

function Breathing({ forSelf }: StoryProps) {
  return (
    <section id="breathing" className="bg-(--night) text-(--silver)">
      <div className="wrap block-pad grid items-center gap-5 md:grid-cols-2 md:gap-[6%]">
        <div>
          <p data-reveal="rise" className="eyebrow tracking-widest text-inherit">
            Ночь &nbsp; / &nbsp; Дыхание
          </p>
          <h2 data-reveal="title" className="display mt-4 text-white lg:mt-[1.5625rem]">
            Дыхание
            <br />
            <em>во сне</em>
          </h2>
          <p data-reveal="copy" className="copy mt-5.5 text-inherit">
            {forSelf
              ? "Пока вы спите, Silver AI следит за ритмом дыхания. Если ритм необычно изменится, родным может прийти уведомление."
              : "Если ночью ритм дыхания близкого необычно изменится, Silver AI может сообщить вам об этом."}
          </p>
        </div>
        <figure data-reveal="media">
          <div className="mb-4 grid grid-cols-[57%_1fr] text-[0.8125rem] lg:text-[0.9375rem]">
            <span>Ритм дыхания</span>
            <span className="text-(--lavender)">Изменение ритма</span>
          </div>
          <picture>
            <source media="(max-width: 767px)" srcSet={rhythmSmall} />
            <img
              src={rhythm}
              loading="lazy"
              alt="Изменение ритма выделено фиолетовым"
              className="aspect-[340/87] w-full md:aspect-[554/168]"
            />
          </picture>
          <figcaption className="caption mt-3 text-inherit lg:mt-12">
            Условная схема, не данные измерения.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Features({ forSelf }: StoryProps) {
  return (
    <>
      <section id="features" className="bg-(--neutral)">
        <div className="relative overflow-clip md:grid md:min-h-[33vw] md:items-center">
          <div className="wrap pt-8 pb-5 md:py-[5vw] md:pr-[49%]">
            <p data-reveal="rise" className="eyebrow tracking-widest">
              Голосовая помощь &nbsp; / &nbsp; Колонка
            </p>
            <h2 data-reveal="title" className="display mt-5 lg:mt-12">
              {forSelf ? "«Поговорим?»" : "«Помоги мне»"}
            </h2>
            <p data-reveal="copy" className="lead mt-[1.0625rem] max-w-[38ch] lg:mt-[2.1875rem]">
              {forSelf
                ? "Расскажите, как прошёл день. Если нужна помощь, скажите «Помоги мне». Колонка поможет связаться с близкими."
                : "Близкому достаточно произнести эти слова. Колонка ответит голосом и поможет связаться с вами."}
            </p>
            <p data-reveal="detail" className="caption mt-2 lg:mt-14">
              Условное изображение колонки
            </p>
          </div>
          <div
            data-reveal="media"
            className="close-up overflow-clip md:absolute md:inset-y-0 md:right-0 md:w-1/2"
          >
            <img
              src={speaker}
              width="1544"
              height="1019"
              className="aspect-[390/200] w-full object-cover object-top md:h-full"
              alt=""
              loading="lazy"
            />
          </div>
        </div>
      </section>
      <Reminder forSelf={forSelf} />
      <Location forSelf={forSelf} />
      <HomeSounds forSelf={forSelf} />
      <Breathing forSelf={forSelf} />
      <section id="devices" className="bg-(--light)">
        <div className="wrap block-pad">
          <Heading
            label="Устройства"
            title={
              <>
                Для общения <em>и помощи</em>
              </>
            }
            intro="Колонка для разговора, часы и камера для связи с близкими."
          />
          <div className="triptych mt-6 lg:mt-7.5">
            {products.map(({ image, label, title, description, personal }) => (
              <article
                data-reveal="rise"
                key={title}
                className="overflow-hidden rounded-[1.25rem] bg-white"
              >
                <img
                  className="aspect-[342/164] w-full object-cover md:aspect-[380/202]"
                  width="380"
                  height="202"
                  src={image}
                  alt=""
                  loading="lazy"
                />
                <div className="p-5 lg:p-7">
                  <p className="eyebrow text-[0.6875rem]/4">{label}</p>
                  <h3 className="my-1.5 text-2xl/[1.875rem] font-bold lg:text-[1.75rem]/[2.125rem]">
                    {title}
                  </h3>
                  <p className="text-(--body)">{forSelf ? personal : description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
