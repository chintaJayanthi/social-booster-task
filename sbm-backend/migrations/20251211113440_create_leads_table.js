exports.up = function (knex) {
  return knex.schema.createTable('leads', function (table) {
    table.increments('id').primary();
    table.string('name', 100).notNullable();
    table.string('email', 150).notNullable();
    table.string('source', 50).notNullable();
    table.string('campaign', 100).notNullable();
    table.string('status', 50).notNullable();
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
};

exports.down = function (knex) {
  return knex.schema.dropTableIfExists('leads');
};
