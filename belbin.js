const sections = [
    {
        title: "Блок 1. Что я могу внести в работу команды",
        items: [
            { key: "a", text: "Я быстро замечаю новые возможности и умею ими пользоваться." },
            { key: "b", text: "Я хорошо лажу с самыми разными людьми." },
            { key: "c", text: "Генерация идей — одна из моих сильных сторон." },
            { key: "d", text: "Я умею «вытаскивать» из людей ценные мысли, которые они могут внести в общее дело." },
            { key: "e", text: "Моя способность доводить дело до конца во многом определяет мою эффективность." },
            { key: "f", text: "Я готов на время стать непопулярным, если это приведёт к достойному результату." },
            { key: "g", text: "Я быстро чувствую, что сработает в знакомой ситуации." },
            { key: "h", text: "Я могу предложить обоснованный аргумент в пользу альтернативного курса действий без предвзятости." }
        ]
    },
    {
        title: "Блок 2. Возможные недостатки в командной работе",
        items: [
            { key: "a", text: "Мне некомфортно, если встречи плохо структурированы и не контролируются." },
            { key: "b", text: "Я склонен быть слишком щедрым к тем, чья обоснованная точка зрения не получила должного внимания." },
            { key: "c", text: "Я склонен много говорить, когда группа переходит к новым идеям." },
            { key: "d", text: "Мой объективный взгляд мешает мне легко и с энтузиазмом присоединяться к коллегам." },
            { key: "e", text: "Иногда меня воспринимают как напористого и авторитарного, если нужно что-то сделать." },
            { key: "f", text: "Мне трудно вести за собой, возможно, потому что я слишком чуток к атмосфере в группе." },
            { key: "g", text: "Я склонен слишком увлекаться собственными идеями и терять нить происходящего." },
            { key: "h", text: "Коллеги считают, что я излишне беспокоюсь о деталях и о том, что что-то может пойти не так." }
        ]
    },
    {
        title: "Блок 3. Когда я участвую в проекте с другими людьми",
        items: [
            { key: "a", text: "Я умею влиять на людей, не оказывая на них давления." },
            { key: "b", text: "Моя бдительность предотвращает небрежные ошибки и упущения." },
            { key: "c", text: "Я готов настаивать на действиях, чтобы встреча не тратила время и не теряла главную цель." },
            { key: "d", text: "Я могу внести что-то оригинальное." },
            { key: "e", text: "Я всегда готов поддержать хорошее предложение в общих интересах." },
            { key: "f", text: "Мне интересно искать новейшие идеи и разработки." },
            { key: "g", text: "Я считаю, что другие ценят мою способность к хладнокровным суждениям." },
            { key: "h", text: "На меня можно положиться в том, что вся необходимая работа будет организована." }
        ]
    },
    {
        title: "Блок 4. Мой характерный подход к групповой работе",
        items: [
            { key: "a", text: "У меня есть тихий интерес к тому, чтобы узнавать коллег ближе." },
            { key: "b", text: "Я не боюсь оспаривать мнения других или придерживаться особой точки зрения." },
            { key: "c", text: "Обычно я нахожу аргумент, чтобы опровергнуть необоснованные предложения." },
            { key: "d", text: "Думаю, у меня есть талант претворять план в жизнь." },
            { key: "e", text: "Я склонен избегать очевидного и выдавать неожиданное." },
            { key: "f", text: "Я привношу долю перфекционизма в любую командную работу." },
            { key: "g", text: "Я готов использовать контакты вне группы." },
            { key: "h", text: "Хотя мне интересны все мнения, я без колебаний принимаю решение, когда это необходимо." }
        ]
    },
    {
        title: "Блок 5. Я получаю удовлетворение от работы, потому что",
        items: [
            { key: "a", text: "Мне нравится анализировать ситуации и взвешивать все возможные варианты." },
            { key: "b", text: "Мне интересно находить практические решения проблем." },
            { key: "c", text: "Мне нравится чувствовать, что я способствую хорошим рабочим отношениям." },
            { key: "d", text: "Я могу оказывать сильное влияние на решения." },
            { key: "e", text: "Я могу встречать людей, которым есть что предложить нового." },
            { key: "f", text: "Я могу добиться от людей согласия по необходимому курсу действий." },
            { key: "g", text: "Я чувствую себя в своей тарелке, когда могу отдать задаче всё внимание." },
            { key: "h", text: "Мне нравится находить область, которая будоражит моё воображение." }
        ]
    },
    {
        title: "Блок 6. Если мне внезапно дают сложную задачу с ограниченным временем и незнакомыми людьми",
        items: [
            { key: "a", text: "Я предпочту уединиться, чтобы найти выход из тупика, прежде чем действовать." },
            { key: "b", text: "Я готов работать с человеком, который демонстрирует самый позитивный подход, каким бы сложным он ни был." },
            { key: "c", text: "Я найду способ уменьшить задачу, определив, что разные люди могут сделать лучше всего." },
            { key: "d", text: "Моё природное чувство срочности поможет не отставать от графика." },
            { key: "e", text: "Думаю, я сохраню хладнокровие и способность ясно мыслить." },
            { key: "f", text: "Я сохраню целеустремлённость, несмотря на давление." },
            { key: "g", text: "Я готов взять на себя инициативу, если почувствую, что группа не продвигается." },
            { key: "h", text: "Я открою дискуссию, чтобы стимулировать новые мысли и сдвинуть дело с места." }
        ]
    },
    {
        title: "Блок 7. Проблемы, с которыми я сталкиваюсь в групповой работе",
        items: [
            { key: "a", text: "Я склонен проявлять нетерпение к тем, кто тормозит прогресс." },
            { key: "b", text: "Другие могут критиковать меня за излишнюю аналитичность и недостаток интуиции." },
            { key: "c", text: "Моё желание, чтобы всё было сделано правильно, может задерживать процесс." },
            { key: "d", text: "Я легко скучаю и полагаюсь на одного-двух «заводных» членов команды." },
            { key: "e", text: "Мне трудно начать, если цели не ясны." },
            { key: "f", text: "Иногда мне плохо удаётся объяснять и прояснять сложные моменты, которые приходят мне в голову." },
            { key: "g", text: "Я сознаю, что требую от других того, чего не могу сделать сам." },
            { key: "h", text: "Я не решаюсь изложить свою точку зрения, когда сталкиваюсь с реальной оппозицией." }
        ]
    }
];

const roleOrder = ["IMP", "CO", "SH", "PL", "RI", "ME", "TW", "CF"];
const roleNames = {
    IMP: "Реализатор",
    CO: "Координатор",
    SH: "Мотиватор (Shaper)",
    PL: "Генератор идей",
    RI: "Разведчик ресурсов",
    ME: "Аналитик-оценщик",
    TW: "Душа команды",
    CF: "Педант (Доводчик)"
};

const keyGrid = [
    { IMP: "g", CO: "d", SH: "f", PL: "c", RI: "a", ME: "h", TW: "b", CF: "e" },
    { IMP: "a", CO: "b", SH: "e", PL: "g", RI: "c", ME: "d", TW: "f", CF: "h" },
    { IMP: "h", CO: "a", SH: "c", PL: "d", RI: "f", ME: "g", TW: "e", CF: "b" },
    { IMP: "d", CO: "h", SH: "b", PL: "e", RI: "g", ME: "c", TW: "a", CF: "f" },
    { IMP: "b", CO: "f", SH: "d", PL: "h", RI: "e", ME: "a", TW: "c", CF: "g" },
    { IMP: "f", CO: "c", SH: "g", PL: "a", RI: "h", ME: "e", TW: "b", CF: "d" },
    { IMP: "e", CO: "g", SH: "a", PL: "f", RI: "d", ME: "b", TW: "h", CF: "c" }
];

// Обратная карта: буква → роль для каждого блока
const letterToRole = keyGrid.map(g => {
    const map = {};
    Object.entries(g).forEach(([role, letter]) => { map[letter] = role; });
    return map;
});

const form = document.getElementById("belbin-form");

sections.forEach((sec, sIdx) => {
    const card = document.createElement("div");
    card.className = "section-card";

    const title = document.createElement("div");
    title.className = "section-title";
    title.textContent = sec.title;
    card.appendChild(title);

    sec.items.forEach(item => {
        const row = document.createElement("div");
        row.className = "statement";

        const label = document.createElement("span");
        label.className = "statement-label";
        label.textContent = item.text;

        const input = document.createElement("input");
        input.type = "number";
        input.min = "0";
        input.max = "10";
        input.value = "0";
        input.dataset.section = sIdx;
        input.dataset.key = item.key;
        input.className = "score-input";
        input.setAttribute("aria-label", item.text);

        row.appendChild(label);
        row.appendChild(input);
        card.appendChild(row);
    });

    const sumEl = document.createElement("div");
    sumEl.className = "section-sum";
    sumEl.dataset.section = sIdx;
    sumEl.textContent = "Сумма: 0 / 10";
    card.appendChild(sumEl);

    form.appendChild(card);
});

function updateSums() {
    let allOk = true;
    sections.forEach((_, sIdx) => {
        const inputs = form.querySelectorAll(`.score-input[data-section="${sIdx}"]`);
        let sum = 0;
        inputs.forEach(inp => { sum += parseInt(inp.value, 10) || 0; });
        const el = form.querySelector(`.section-sum[data-section="${sIdx}"]`);
        el.textContent = `Сумма: ${sum} / 10`;
        el.className = "section-sum " + (sum === 10 ? "ok" : "bad");
        if (sum !== 10) allOk = false;
    });
    return allOk;
}

form.addEventListener("input", updateSums);

document.getElementById("calc-btn").addEventListener("click", () => {
    const allOk = updateSums();
    const errEl = document.getElementById("error-msg");
    if (!allOk) {
        errEl.textContent = "⚠️ В каждом блоке сумма баллов должна быть равна 10. Исправьте выделенные блоки.";
        errEl.style.display = "block";
        return;
    }
    errEl.style.display = "none";

    const totals = {};
    roleOrder.forEach(r => { totals[r] = 0; });

    sections.forEach((_, sIdx) => {
        form.querySelectorAll(`.score-input[data-section="${sIdx}"]`).forEach(inp => {
            const val = parseInt(inp.value, 10) || 0;
            const role = letterToRole[sIdx][inp.dataset.key];
            if (role) totals[role] += val;
        });
    });

    const maxVal = Math.max(...Object.values(totals), 1);
    const barsContainer = document.getElementById("role-bars");
    barsContainer.innerHTML = "";

    roleOrder.slice().sort((a, b) => totals[b] - totals[a]).forEach(role => {
        const pct = Math.round((totals[role] / maxVal) * 100);
        const row = document.createElement("div");
        row.className = "role-row";
        row.innerHTML = `
            <span class="role-name">${roleNames[role]}</span>
            <div class="bar-track">
                <div class="bar-fill" style="width:${pct}%">${totals[role]}</div>
            </div>
        `;
        barsContainer.appendChild(row);
    });

    const sorted = roleOrder.slice().sort((a, b) => totals[b] - totals[a]);
    const top = sorted[0];
    const second = sorted[1];
    const low = sorted.slice(-2);

    document.getElementById("interpretation").innerHTML = `
        <strong>Наиболее выраженная роль:</strong> ${roleNames[top]} (${totals[top]} баллов).<br>
        <strong>Поддерживающая роль:</strong> ${roleNames[second]} (${totals[second]} баллов).<br>
        <strong>Наименее выраженные роли:</strong> ${roleNames[low[0]]} и ${roleNames[low[1]]}.
        Это зоны, которые в команде должны закрывать другие участники.
    `;

    const results = document.getElementById("results");
    results.classList.add("active");
    results.scrollIntoView({ behavior: "smooth" });
});