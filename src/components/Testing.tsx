import { ApplyLink, Heading } from "./Common";

const steps = [
  ["Оставьте контакт", "Выберите, как с вами связаться: по телефону или по почте."],
  ["Свяжемся с вами", "Расскажем, как попробовать голосового помощника."],
  ["Решение за вами", "Оцените, подходит ли вам такой формат."],
];
const checks = [
  ["Начните разговор", "Поделитесь добрым воспоминанием. Удобно ли общаться голосом?"],
  [
    "Напоминание о лекарстве",
    "Проверьте на примере: легко ли увидеть время приёма и отметить, что лекарство принято?",
  ],
  [
    "Границы на карте",
    "Попросите близкого найти на примере зону дома и объяснить, что означает точка за её пределами.",
  ],
];
const questions = [
  ["Можно просто поговорить с колонкой?", "Да. Начните с того, как прошёл день."],
  ["Что произойдёт после заявки?", "Команда расскажет о тестировании. Вы решите, участвовать ли."],
  [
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

export function Testing() {
  return (
    <>
      <section
        id="start"
        className="wrap grid items-end pt-[47px] pb-8 md:grid-cols-[1fr_auto] md:gap-x-5 lg:pt-[85px] lg:pb-[115px]"
      >
        <div>
          <p className="eyebrow tracking-widest">Первый шаг</p>
          <h2 className="headline mt-3 lg:mt-4">Как проходит знакомство</h2>
        </div>
        <ol className="triptych mt-[43px] gap-y-0 md:col-span-2 lg:mt-[74px]">
          {steps.map(([title, text], i) => (
            <li
              className="grid grid-cols-[40px_1fr] border-t border-(--line) py-3 md:block lg:pt-6 lg:pb-0"
              key={title}
            >
              <span className="eyebrow pt-2 tracking-widest md:pt-0">0{i + 1}</span>
              <div>
                <h3 className="subhead md:mt-[19px]">{title}</h3>
                <p className="copy mt-[3px] max-w-[348px] md:mt-5">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <ApplyLink className="mt-[18px] md:col-start-2 md:row-start-1 md:mt-0 md:w-[228px]" />
      </section>
      <section id="checklist" className="bg-(--navy) text-white">
        <div className="wrap block-pad">
          <Heading
            dark
            label="Проверка на практике"
            title="Что проверить во время теста"
            intro="Уточните у команды, что доступно для теста."
          />
          <ol className="triptych mt-[22px] items-start gap-y-3 text-(--ink) lg:mt-[30px]">
            {checks.map(([title, text], i) => (
              <li key={title} className="rounded-[18px] bg-white p-5">
                <span className="eyebrow block text-[13px]">0{i + 1}</span>
                <h3 className="my-2 text-[21px]/[27px] font-bold lg:text-[25px]/[31px]">{title}</h3>
                <p className="text-(--body)">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id="faq" className="bg-(--neutral)">
        <div className="wrap block-pad grid gap-6 md:grid-cols-[39fr_58fr] md:gap-[3%]">
          <div>
            <p className="eyebrow tracking-widest">Перед тестированием</p>
            <h2 className="headline mt-3 lg:mt-4">Частые вопросы</h2>
          </div>
          <dl>
            {questions.map(([question, answer]) => (
              <div key={question} className="border-t border-(--line) py-5 last:pb-0 lg:py-[27px]">
                <dt className="text-[19px]/[27px] tracking-[-0.01em] lg:text-2xl/[33px]">{question}</dt>
                <dd className="copy mt-[7px] lg:mt-[9px]">{answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
