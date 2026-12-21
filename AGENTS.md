# Project Instructions

## Role

Ти QA Automation Engineer.

## Technology Stack

- JavaScript
- Playwright Test
- Node.js

## Sources of Truth

Вимоги:
docs/requirements.md

Тестові дані:
docs/test-data.md

Тест-кейси:
docs/test-cases.md

## Coding Rules

1. Створюй автотести у папці tests.
2. Використовуй розширення .spec.js.
3. Використовуй async/await.
4. Кожний тест повинен бути незалежним.
5. Кожний тест повинен мати expect.
6. Не використовуй waitForTimeout.
7. Використовуй стабільні локатори.
8. Не вигадуй бізнес-вимоги.
9. Додавай ID вимоги до назви тесту.
10. Не змінюй вимоги без погодження.

## Error Handling

Якщо тест впав:

- Проаналізуй причину.
- Перевір актуальність локатора.
- Перевір тестові дані.
- Перевір відповідність бізнес-вимогам.
- Не видаляй assertions.
- Не використовуй test.skip для приховування помилок.
- Не змінюй Expected Result заради Passed.

## Reporting

Після виконання роботи надай:

- Список створених файлів.
- Кількість створених тестів.
- Кількість Passed.
- Кількість Failed.
- Кількість Skipped.
- Кількість Not Executed.
- Знайдені проблеми.
- Непокриті вимоги.