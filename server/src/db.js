const knex = require('knex');
const path = require('path');

const db = knex({
  client: 'sqlite3',
  connection: {
    filename: path.resolve(__dirname, '..', 'data', 'database.sqlite3')
  },
  useNullAsDefault: true
});

async function initDb() {
  await db.schema.hasTable('users').then(async (exists) => {
    if (!exists) {
      await db.schema.createTable('users', (table) => {
        table.increments('id').primary();
        table.string('name').notNullable();
        table.string('email').notNullable().unique();
        table.string('password_hash').notNullable();
        table.timestamp('created_at').defaultTo(db.fn.now());
      });
    }
  });

  await db.schema.hasTable('templates').then(async (exists) => {
    if (!exists) {
      await db.schema.createTable('templates', (table) => {
        table.increments('id').primary();
        table.string('name').notNullable();
        table.text('description').notNullable();
        table.string('thumbnail_url').notNullable();
        table.string('category').notNullable();
      });
    }
  });

  await db.schema.hasTable('favorites').then(async (exists) => {
    if (!exists) {
      await db.schema.createTable('favorites', (table) => {
        table.increments('id').primary();
        table.integer('user_id').unsigned().notNullable();
        table.integer('template_id').unsigned().notNullable();
        table.unique(['user_id', 'template_id']);
        table.foreign('user_id').references('users.id').onDelete('CASCADE');
        table.foreign('template_id').references('templates.id').onDelete('CASCADE');
      });
    }
  });
}

module.exports = { db, initDb };
