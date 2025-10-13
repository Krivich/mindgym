// app-options.js
import { createLLMProviderSelector } from './llm-provider-selector.js';

export class AppOptions {
    constructor(btnId, menuId, llmContainerId) {
        this.btn = document.getElementById(btnId);
        this.menu = document.getElementById(menuId);
        this.llmContainerId = llmContainerId;
        this.courseType = null;
        this.courseId = null;
        this.onAction = null;

        if (!this.btn || !this.menu) {
            throw new Error('AppOptions: required elements not found');
        }

        // Инициализация LLM-селектора внутри меню
        this.llmSelector = createLLMProviderSelector(llmContainerId);

        this.init();
    }

    init() {
        this.btn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggle();
        });

        document.addEventListener('click', () => {
            this.hide();
        });

        this.menu.addEventListener('click', (e) => {
            e.stopPropagation();
            if (e.target.classList.contains('app-option-btn')) {
                const action = e.target.dataset.action;
                this.onAction?.(action, this.courseId);
                if (action !== 'share') this.hide(); // share может показывать alert
            }
        });

        // Синхронизируем выбор провайдера с глобальным состоянием
        this.llmSelector.setOnConfigChange((config) => {
            window.llmProviderSelector?.saveConfig(config); // если используется глобальный
            // ИЛИ просто обновляем глобальный объект, если он есть
        });
    }

    toggle() {
        if (this.menu.style.display === 'block') {
            this.hide();
        } else {
            this.show();
        }
    }

    show() {
        this.updateCourseActionsVisibility();
        this.menu.style.display = 'block';

        // Позиционируем под кнопкой
        const btnRect = this.btn.getBoundingClientRect();
        this.menu.style.top = `${btnRect.bottom + window.scrollY + 4}px`;
        this.menu.style.right = `${window.innerWidth - btnRect.right - 4}px`;
    }

    hide() {
        this.menu.style.display = 'none';
    }

    updateCourseActionsVisibility() {
        const section = this.menu.querySelector('#courseActionsSection');
        const editBtn = this.menu.querySelector('[data-action="edit"]');
        const deleteBtn = this.menu.querySelector('[data-action="delete"]');

        if (this.courseType) {
            section.style.display = 'block';
            if (this.courseType === 'local') {
                editBtn.style.display = 'block';
                deleteBtn.style.display = 'block';
            } else {
                editBtn.style.display = 'none';
                deleteBtn.style.display = 'none';
            }
        } else {
            section.style.display = 'none';
        }
    }

    setCourse(type, id = null) {
        this.courseType = type;
        this.courseId = id;
        this.updateCourseActionsVisibility();
    }

    setOnAction(callback) {
        this.onAction = callback;
    }

    // Метод для обновления LLM-конфига извне (например, при загрузке)
    updateLLMConfig(config) {
        // llm-provider-selector должен поддерживать программную установку
        // Пока что просто синхронизируем через localStorage и пересоздание
        // В идеале — добавить метод `loadConfig(config)` в LLMProviderSelector
    }
}