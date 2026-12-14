# Интернет-магазин электроники

Учебный проект по дисциплине «База данных». Лабораторная работа № 9 продолжает проект ЛР № 8 и переносит полноатрибутную модель из ЛР № 7 в Sequelize.

**Автор** — Зейтулаев Кемал, И-2-25.

## Запуск

```sh
cp -n .env.sample .env
docker compose -p bd-lab-9 up --build -d
docker compose -p bd-lab-9 ps
docker compose -p bd-lab-9 logs app
curl http://localhost:6869/health
```

Используйте для ЛР № 9 отдельную пустую базу `electronics_store_lab9` и новый том Compose `bd-lab-9_db`. Если в рабочей папке уже есть настройки ЛР № 8, подготовьте для ЛР № 9 отдельную копию `.env.sample` и передайте её через `docker compose --env-file ПУТЬ -p bd-lab-9`. Старую базу можно продолжать запускать из копии проекта ЛР № 8.

С хоста клиент PostgreSQL подключается к `127.0.0.1:5435`. Имя базы, пользователь и пароль берутся из файла настроек. Контейнер приложения использует адрес `postgresdb:5432`. API сохраняет маршруты `/` и `/health`.

## ЛР № 10

Запустите проект из репозитория с отдельной базой и портами для ЛР № 10.

```sh
POSTGRES_DB=electronics_store_lab10 POSTGRES_LOCAL_PORT=5436 NODE_LOCAL_PORT=6870 \
  docker compose -p bd-lab-10 up -d --build
curl http://127.0.0.1:6870/health
```

В pgAdmin подключитесь к `127.0.0.1:5436`, база `electronics_store_lab10`. Имя пользователя и пароль берутся из `.env` или из значений по умолчанию в Compose. [Отчёт по ЛР № 10](reports/lab-10/).

## Модель данных

- Каталог: `categories`, `manufacturers`, `products`, `parameters`, `product_features`.
- Склады и цены: `warehouses`, `stocks`, `prices`.
- Заказы: `clients`, `employees`, `order_statuses`, `orders`, `order_items`, `payments`, `deliveries`.

Модели зарегистрированы в `app/models/index.js`. В ЛР № 10 их ассоциации вынесены в `app/models/references.model.js`, который вызывается после регистрации моделей. Sequelize создаёт таблицы и внешние ключи. Для характеристик, остатков и позиций заказа определены составные первичные ключи. При старте в той же транзакции выполняется `app/models/schema-rules.sql` с проверками строк, бизнес-правилами и представлениями для расчёта стоимости позиции и итога заказа.

В новой БД цена хранится с периодом действия в `prices`, а значения характеристик — в `product_features`. Код сохраняет имена полей JavaScript в camelCase, а Sequelize сопоставляет их с колонками PostgreSQL в snake_case.

## Просмотр таблиц

```sh
docker compose -p bd-lab-9 exec postgresdb sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
```

В `psql` выполните `\dt` для списка таблиц, `\d categories` для структуры категорий и `\d order_items` для ключей позиций заказа.
