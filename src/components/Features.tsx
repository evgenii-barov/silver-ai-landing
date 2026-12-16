import camera from "../assets/camera.png";
import speaker from "../assets/speaker.png";
import watch from "../assets/watch.png";
import cameraCard from "../assets/camera-card.png";
import speakerCard from "../assets/speaker-card.png";
import watchCard from "../assets/watch-card.png";
import zone from "../assets/zone.svg";
import zoneSmall from "../assets/zone-mobile.svg";
import rhythm from "../assets/rhythm.svg";
import rhythmSmall from "../assets/rhythm-mobile.svg";
import { Heading } from "./Common";

const products = [
  {
    image: speakerCard,
    label: "Дома · разговор",
    title: "Колонка",
    description: "Можно просто поговорить или попросить о помощи. Достаточно обратиться голосом.",
  },
  {
    image: watchCard,
    label: "На прогулке · часы",
    title: "Часы",
    description:
      "Помогают родным узнать местоположение близкого. Если он покинет зону дома, близкие могут получить уведомление.",
  },
  {
    image: cameraCard,
    label: "Дома · звук",
    title: "Камера",
    description: "Может распознать звук, похожий на падение или крик. Близкие получат уведомление.",
  },
];

function Reminder() {
  const fields = [
    ["Для чего", "Пояснение к назначению"],
    ["Когда", "Время по схеме врача"],
    ["Сколько", "Доза из назначения"],
  ];
  return (
    <section
      id="medicine"
      className="wrap grid gap-7 py-[30px] md:grid-cols-[1.25fr_1fr] md:gap-[6.8%] lg:pt-[45px] lg:pb-[39px]"
    >
      <div>
        <p className="eyebrow tracking-widest">Приём лекарств</p>
        <h2 className="headline mt-[18px]">
          Только по
          <br />
          назначению врача.
        </h2>
      </div>
      <div className="lg:mt-12 lg:max-w-[484px]">
        <p className="lead">
          В напоминании видно, для чего назначено лекарство, когда и сколько его принять. Приём можно
          отметить.
        </p>
        <div className="mt-5 rounded-[18px] border border-(--line) bg-(--light) px-[17px] py-[15px] text-(--navy) lg:mt-6 lg:rounded-[22px] lg:px-[21px]">
          <p className="eyebrow leading-4">Пример напоминания</p>
          <h3 className="my-1.5 text-xl/[26px] font-bold lg:text-2xl">Приём лекарства</h3>
          <dl>
            {fields.map(([name, value]) => (
              <div
                key={name}
                className="grid grid-cols-[27%_1fr] border-t border-(--brand)/20 py-1.5 text-sm/5 lg:grid-cols-[24%_1fr]"
              >
                <dt className="font-bold">{name}</dt>
                <dd className="lg:text-[15px]">{value}</dd>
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

function Location() {
  return (
    <section id="location" className="bg-(--brand) text-white">
      <div className="wrap grid items-center gap-3 pt-[30px] pb-5 md:grid-cols-[1fr_46.33%] md:gap-[6.083%] lg:py-[38px]">
        <div className="md:order-last">
          <p className="eyebrow tracking-widest text-white">На прогулке &nbsp; / &nbsp; Часы</p>
          <h2 className="headline mt-3.5 md:mt-6 md:text-[clamp(44px,5vw,72px)] md:leading-[1.06] md:tracking-[-0.05em]">
            Где сейчас
            <br />
            близкий?
          </h2>
          <p className="lead mt-2 text-white md:mt-1 md:text-[clamp(18px,1.63vw,24px)]">
            <span className="md:hidden">
              По часам родные могут узнать, где близкий. Если часы окажутся вне зоны дома, может прийти
              уведомление.
            </span>
            <span className="hidden md:inline">
              Часы позволяют отслеживать, где находится близкий. При выходе за пределы установленной зоны
              (дома) приходит оповещение.
            </span>
          </p>
          <p className="caption mt-2 text-white">Условное изображение часов</p>
        </div>
        <div className="grid items-center justify-items-center gap-4 md:-ml-[8%] md:w-full md:grid-cols-[55%_45%] md:gap-0 xl:-ml-[11.9%]">
          <img
            src={watch}
            width="385"
            height="340"
            alt=""
            loading="lazy"
            className="aspect-[342/176] w-full rounded-[17px] object-cover object-[center_45%] md:aspect-[385/340] md:w-[122.6%] md:max-w-none md:justify-self-start md:rounded-none"
          />
          <picture className="z-10 w-[91.23%] md:w-full md:translate-y-[5%]">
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

function HomeSounds() {
  return (
    <section
      id="sounds"
      className="wrap grid gap-5 py-[35px] md:grid-cols-[615fr_471fr] md:gap-x-[9.5%] md:pt-[38px] md:pb-8"
    >
      <div>
        <p className="eyebrow tracking-widest">Звуки дома &nbsp; / &nbsp; Камера и колонка</p>
        <h2 className="headline mt-3.5 md:mt-[17px]">
          Тревожный
          <br />
          звук дома
        </h2>
        <p className="lead mt-2.5 lg:mt-[18px]">
          <span className="md:hidden">
            Если камера или колонка распознают звук, похожий на падение или крик, близкие могут получить
            уведомление.
          </span>
          <span className="hidden md:inline">
            Встроенный ИИ анализирует данные, поступающие с камеры и колонки, и отслеживает текущую
            ситуацию. Если фиксируется падение или крик, родные получат уведомление.
          </span>
        </p>
      </div>
      <figure className="md:col-start-2 md:row-span-2 md:row-start-1">
        <img
          src={camera}
          width="471"
          height="362"
          alt=""
          loading="lazy"
          className="aspect-[342/170] w-full object-cover object-top md:aspect-[471/362]"
        />
        <figcaption className="caption mt-1.5">Условное изображение камеры</figcaption>
      </figure>
      <aside className="grid gap-1 self-start rounded-[14px] border border-(--brand)/20 bg-(--light) px-4 py-3 text-(--navy)">
        <p className="eyebrow leading-4">Пример уведомления</p>
        <p className="text-lg/6 font-bold lg:text-xl/[25px]">Дома слышен звук, похожий на падение</p>
        <p className="text-sm/[19px] lg:text-[15px]/5">
          Свяжитесь с близким, чтобы узнать, всё ли в порядке.
        </p>
      </aside>
    </section>
  );
}

function Breathing() {
  return (
    <section id="breathing" className="bg-(--night) text-(--silver)">
      <div className="wrap grid items-center gap-5 py-9 md:grid-cols-[1fr_46.48%] md:gap-[3.33%] md:pr-2 lg:min-h-[390px] lg:py-[52px]">
        <div>
          <p className="eyebrow tracking-widest text-inherit">Ночь &nbsp; / &nbsp; Дыхание</p>
          <h2 className="display mt-4 text-white lg:mt-[25px]">
            Дыхание
            <br />
            во сне
          </h2>
          <p className="copy mt-[22px] text-inherit">
            <span className="md:hidden">
              Silver AI следит за ритмом дыхания ночью. Если он необычно изменится, близкие могут
              получить уведомление.
            </span>
            <span className="hidden md:inline">
              Если произойдут тревожные изменения, приложение оповестит родных.
            </span>
          </p>
        </div>
        <figure>
          <div className="mb-4 grid grid-cols-[57%_1fr] text-[13px] lg:text-[15px]">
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

export function Features() {
  return (
    <>
      <section id="features" className="bg-(--neutral)">
        <div className="relative mx-auto max-w-[1440px] md:grid md:min-h-[min(31.67vw,456px)] md:items-center">
          <div className="wrap pt-8 pb-3.5 md:py-9 md:pr-[45%] lg:py-12">
            <p className="eyebrow tracking-widest">Голосовая помощь &nbsp; / &nbsp; Колонка</p>
            <h2 className="display mt-5 lg:mt-12">«Поговорим?»</h2>
            <p className="lead mt-[17px] max-w-[495px] lg:mt-[35px]">
              Расскажите, как прошёл день. Если нужна помощь, скажите «Помоги мне» — колонка поможет
              связаться с близкими.
            </p>
            <p className="caption mt-2 lg:mt-14">Условное изображение колонки</p>
          </div>
          <img
            src={speaker}
            width="690"
            height="456"
            className="aspect-[390/200] w-full object-cover object-top md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[47.9167%]"
            alt=""
            loading="lazy"
          />
        </div>
      </section>
      <Reminder />
      <Location />
      <HomeSounds />
      <Breathing />
      <section id="devices" className="bg-(--light)">
        <div className="wrap block-pad">
          <Heading
            label="Устройства"
            title="Для общения и помощи"
            intro="Колонка для разговора, часы и камера для связи с близкими."
          />
          <div className="triptych mt-6 lg:mt-[30px]">
            {products.map(({ image, label, title, description }) => (
              <article key={title} className="overflow-hidden rounded-[20px] bg-white">
                <img
                  className="aspect-[342/164] w-full object-cover md:aspect-[380/202]"
                  width="380"
                  height="202"
                  src={image}
                  alt=""
                  loading="lazy"
                />
                <div className="p-5">
                  <p className="eyebrow text-[11px]/4">{label}</p>
                  <h3 className="my-1.5 text-2xl/[30px] font-bold lg:text-[28px]/[34px]">{title}</h3>
                  <p className="text-(--body)">{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
