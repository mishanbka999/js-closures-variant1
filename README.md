# Closures and Memoization

Практична робота №9 з JavaScript.

Проєкт демонструє використання замикань, приватного стану та мемоізації.

Реалізовано:
- createCounter
- createLimitedCounter
- createStepCounter
- memoize
- memoizeExpiring

Функціонал:
- приватні змінні
- незалежні екземпляри
- кешування функцій
- TTL cache
- benchmark fibonacci

Структура проєкту:

src/
    counterFactory.js
    limitedCounter.js
    stepCounter.js
    memoize.js
    memoizeExpiring.js
    fibonacci.js
    benchmark.js

tests/
    counter.test.js
    memoize.test.js

demo.js
README.md
package.json

Запуск:

npm init -y

node demo.js

node src/benchmark.js

node tests/counter.test.js

node tests/memoize.test.js