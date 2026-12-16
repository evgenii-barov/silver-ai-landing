import { useSyncExternalStore } from "react";
import { ApplyLink, Heading, type StoryProps } from "./Common";

const compact = window.matchMedia("(width < 48rem)");

function subscribeToWidth(update: () => void) {
  compact.addEventListener("change", update);
  return () => compact.removeEventListener("change", update);
}

export function Testing({ forSelf }: StoryProps) {
  const collapsible = useSyncExternalStore(subscribeToWidth, () => compact.matches);
  const steps = [
    ["Оставьте контакт", "Выберите, как с вами связаться: по телефону или по почте."],
    ["Свяжемся с вами", "Расскажем, как попробовать голосового помощника."],
    [
      "Решение за вами",
      forSelf
        ? "Попробуйте поговорить с колонкой и решите, удобно ли вам."
        : "Оцените, подходит ли вам такой формат.",
    ],
  ];
  const checks = [
    ["Начните разговор", "Поделитесь добрым воспоминанием. Удобно ли общаться голосом?"],
    [
      "Напоминание о лекарстве",
      "Проверьте на примере: легко ли увидеть время приёма и отметить, что лекарство принято?",
    ],
    [
      "Границы на карте",
      forSelf
        ? "Найдите на схеме зону дома. Понятно ли, когда родным может прийти уведомление?"
        : "Попросите близкого найти на примере зону дома и объяснить, что означает точка за её пределами.",
    ],
  ];
  const questions = [
    ["Можно просто поговорить с колонкой?", "Да. Начните с того, как прошёл день."],
    ["Что произойдёт после заявки?", "Команда расскажет о тестировании. Вы решите, участвовать ли."],
    forSelf
      ? [
          "Что узнают близкие, если дома раздастся резкий звук?",
          "Им может прийти уведомление о звуке, похожем на падение или крик. По нему нельзя точно узнать, что случилось.",
        ]
      : [
          "Пришло уведомление о резком звуке. Что делать?",
          "Позвоните близкому. Сам по себе сигнал не означает падение.",
        ],
    [
      "Кто определяет время приёма и дозу лекарства?",
      "Это назначает врач. Напоминание помогает свериться с назначением и отметить приём.",
    ],
    [
      "О чём может сообщить Silver AI ночью?",
      "Родные могут получить уведомление, если ритм дыхания необычно изменится. По уведомлению нельзя определить причину.",
    ],
    [
      "Заменяет ли Silver AI врача или экстренные службы?",
      "Нет. Медицинские решения принимает врач. В экстренной ситуации обращайтесь в экстренные службы напрямую.",
    ],
  ];

  return (
    <>
      <section id="start" className="wrap block-pad grid items-end md:grid-cols-[1fr_auto] md:gap-x-5">
        <div>
          <p data-reveal="rise" className="eyebrow tracking-widest">
            Первый шаг
          </p>
          <h2 data-reveal="title" className="headline mt-3 lg:mt-4">
            {forSelf ? "Как попробовать Silver AI" : "Как проходит знакомство"}
          </h2>
        </div>
        <ol className="triptych mt-6 gap-y-0 md:col-span-2 md:mt-[2.6875rem] lg:mt-18.5">
          {steps.map(([title, text], i) => (
            <li
              data-reveal="rise"
              className="grid grid-cols-[40px_1fr] border-t border-(--line) py-3 md:block lg:pt-6 lg:pb-0"
              key={title}
            >
              <span className="eyebrow pt-2 tracking-widest md:pt-0">0{i + 1}</span>
              <div>
                <h3 className="subhead md:mt-[1.1875rem]">{title}</h3>
                <p className="copy mt-[0.1875rem] max-w-[36ch] md:mt-5">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <ApplyLink className="mt-4.5 md:col-start-2 md:row-start-1 md:mt-0 md:w-57" />
      </section>
      <section id="checklist" className="bg-(--navy) text-white">
        <div className="wrap block-pad">
          <Heading
            dark
            label="Проверка на практике"
            title="Что проверить во время теста"
            intro="Уточните у команды, что доступно для теста."
          />
          <ol className="triptych mt-5.5 items-start gap-y-3 text-(--ink) lg:mt-7.5">
            {checks.map(([title, text], i) => (
              <li data-reveal="rise" key={title} className="rounded-[1.125rem] bg-white p-5 lg:p-7">
                <span className="eyebrow block text-[0.8125rem]">0{i + 1}</span>
                <h3 className="my-2 text-[1.3125rem]/[1.6875rem] font-bold lg:text-[1.5625rem]/[1.9375rem]">
                  {title}
                </h3>
                <p className="text-(--body)">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id="faq" className="bg-(--neutral)">
        <div className="wrap block-pad grid gap-6 md:grid-cols-[39fr_58fr] md:gap-[3%]">
          <div>
            <p data-reveal="rise" className="eyebrow tracking-widest">
              Перед тестированием
            </p>
            <h2 data-reveal="title" className="headline mt-3 lg:mt-4">
              Частые вопросы
            </h2>
          </div>
          {collapsible ? (
            <div className="mobile-faq">
              {questions.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p className="copy pb-5">{answer}</p>
                </details>
              ))}
            </div>
          ) : (
            <dl>
              {questions.map(([question, answer]) => (
                <div
                  data-reveal="rise"
                  key={question}
                  className="border-t border-(--line) py-5 last:pb-0 lg:py-[1.6875rem]"
                >
                  <dt className="text-[1.1875rem]/[1.6875rem] tracking-[-0.01em] lg:text-2xl/[2.0625rem]">
                    {question}
                  </dt>
                  <dd className="copy mt-[0.4375rem] lg:mt-[0.5625rem]">{answer}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>
    </>
  );
}
