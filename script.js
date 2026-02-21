document.addEventListener('DOMContentLoaded', function() {
    // ===== АНИМАЦИЯ ЧАСТИЦ (ПЫЛЬЦА) =====
    function createParticles() {
        const particlesContainer = document.getElementById('particles');
        const count = 30; // Количество частиц
        
        for (let i = 0; i < count; i++) {
            const span = document.createElement('span');
            const size = Math.random() * 5 + 2; // от 2 до 7px
            
            span.style.width = size + 'px';
            span.style.height = size + 'px';
            span.style.left = Math.random() * 100 + '%';
            span.style.top = Math.random() * 100 + '%';
            span.style.animationDelay = Math.random() * 10 + 's';
            span.style.background = `rgba(255, ${Math.random() * 100 + 100}, 150, 0.6)`;
            
            particlesContainer.appendChild(span);
        }
    }
    createParticles();

    // ===== ДАННЫЕ О ПЕРСОНАЖАХ =====
    const characters = [
        {
            name: "Фриск",
            desc: "Ребёнок, упавший в Подземелье. Их решительность может изменить всё."
        },
        {
            name: "Сэнс",
            nameStyle: "Sans",
            desc: "Ленивый скелет, который любит шутить и есть кетчуп. Никогда не суди по внешности."
        },
        {
            name: "Папирус",
            desc: "Крутой скелет, мечтающий попасть в Королевскую гвардию. Очень дружелюбный!"
        },
        {
            name: "Ториэль",
            desc: "Бывшая королева Подземелья. Заботится о каждом, кто попадает в Руины."
        },
        {
            name: "Андайн",
            desc: "Капитан Королевской гвардии. Невероятно целеустремлённая рыба."
        },
        {
            name: "Меттатон",
            desc: "Робот-звезда сцены! Он ослепителен, искромётен и хочет шоу!"
        },
        {
            name: "Flowey",
            desc: "Цветок, который многое помнит. Не доверяй ему."
        },
        {
            name: "Гастер",
            desc: "Таинственный учёный, который... существует ли он вообще?"
        }
    ];

    // ===== ЗАПОЛНЕНИЕ КАРТОЧЕК =====
    const grid = document.getElementById('characterGrid');
    
    characters.forEach(char => {
        const card = document.createElement('div');
        card.className = 'character-card';
        
        const name = document.createElement('h3');
        name.textContent = char.nameStyle || char.name; // Используем специальное имя, если есть
        
        const desc = document.createElement('p');
        desc.textContent = char.desc;
        
        card.appendChild(name);
        card.appendChild(desc);
        grid.appendChild(card);
    });

    // ===== ИНТЕРАКТИВ С ДУШОЙ =====
    const soul = document.getElementById('soul');
    const soulText = document.getElementById('soulText');
    const buttons = document.querySelectorAll('.soul-btn');
    const resetBtn = document.getElementById('resetSoul');

    // Цвета для разных душ
    const soulColors = {
        '💙 Честность': '#48A0FF',
        '💚 Доброта': '#48FFA0',
        '💛 Справедливость': '#FFE45C',
        '💚 Милосердие': '#48FFA0',
        '🧡 Храбрость': '#FF8A5C',
        '💜 Настойчивость': '#C85CFF',
        '❤️ Решительность': '#FF5646'  // Красный (оригинал)
    };

    // Тексты для каждой души
    const soulMessages = {
        '💙 Честность': 'Честность ведёт тебя',
        '💚 Доброта': 'Твоя доброта согревает',
        '💛 Справедливость': 'Баланс превыше всего',
        '💚 Милосердие': 'Ты даёшь второй шанс',
        '🧡 Храбрость': 'Твоя храбрость безгранична',
        '💜 Настойчивость': 'Ты никогда не сдаёшься',
        '❤️ Решительность': 'РЕШИТЕЛЬНОСТЬ'
    };

    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            const color = this.dataset.color;
            const btnText = this.textContent;
            
            // Меняем цвет души
            soul.style.background = color;
            
            // Меняем текст под душой
            if (soulMessages[btnText]) {
                soulText.textContent = soulMessages[btnText];
            } else {
                soulText.textContent = 'Твоя душа';
            }
            
            // Маленькая анимация
            soul.style.transform = 'scale(1.2)';
            setTimeout(() => {
                soul.style.transform = 'scale(1)';
            }, 200);

            // Меняем цвет границы секции (немного)
            document.querySelector('.soul-section').style.borderColor = color;
        });
    });

    // Сброс на стандартную душу
    resetBtn.addEventListener('click', function() {
        soul.style.background = '#FF5646';
        soulText.textContent = 'Решительность';
        document.querySelector('.soul-section').style.borderColor = '#ff4488';
        
        soul.style.transform = 'scale(1.2)';
        setTimeout(() => {
            soul.style.transform = 'scale(1)';
        }, 200);
    });

    // Клик по самой душе (пасхалка)
    soul.addEventListener('click', function() {
        soulText.textContent = '* Твоё ИМЯ *';
        soul.style.background = '#FFFFFF';
        setTimeout(() => {
            soul.style.background = '#FF5646';
            soulText.textContent = 'Решительность';
        }, 1500);
    });

    // ===== МАЛЕНЬКИЙ СЕКРЕТ =====
    console.log('* Ты полон решительности *');
});