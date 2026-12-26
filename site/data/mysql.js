// MySQL tab.
// Item fields: title, summary, definition, points, diagram, compile, example.
(window.QB_SECTIONS = window.QB_SECTIONS || []).push({
  id: "mysql",
  label: "MySQL",
  description: "Most important MySQL / SQL interview questions with queries.",
  groups: [
    // ------------------------------------------------------------------
    {
      title: "SQL Basics",
      description: "Keys, normalization, commands and grouping.",
      items: [
        {
          title: "What is MySQL? SQL vs NoSQL",
          summary: "Relational database basics.",
          definition:
            "MySQL is an open-source <b>relational database (RDBMS)</b>: data is stored in tables with rows and columns, linked by keys, and queried with SQL.",
          points: [
            "<b>SQL (relational)</b>: MySQL, PostgreSQL, SQL Server. Fixed schema, tables, joins, strong consistency (ACID). Banking, orders, ERP.",
            "<b>NoSQL</b>: MongoDB, Redis, Cassandra. Flexible schema (documents, key-value), scales horizontally easily. Logs, caching, fast-changing data.",
            "SQL command groups: <b>DDL</b> (CREATE, ALTER, DROP), <b>DML</b> (INSERT, UPDATE, DELETE), <b>DQL</b> (SELECT), <b>DCL</b> (GRANT, REVOKE), <b>TCL</b> (COMMIT, ROLLBACK).",
            "MySQL's default storage engine <b>InnoDB</b> supports transactions, foreign keys and row-level locking.",
          ],
          example: `CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (name, email) VALUES ('Pradip', 'pradip@example.com');
SELECT id, name FROM users WHERE email = 'pradip@example.com';`,
        },
        {
          title: "Primary, Foreign, Unique and Composite keys",
          summary: "How rows are identified and linked.",
          definition: "Keys uniquely identify rows and define relationships between tables.",
          points: [
            "<b>Primary key</b>: uniquely identifies each row; NOT NULL; one per table. <code>users.id</code>",
            "<b>Foreign key</b>: column pointing to another table's primary key; keeps data consistent (referential integrity). <code>orders.user_id → users.id</code>",
            "<b>Unique key</b>: no duplicates, but allows NULL; many per table. <code>email</code>",
            "<b>Composite key</b>: primary key made of two or more columns. <code>(student_id, course_id)</code>",
            "<code>ON DELETE CASCADE</code>: deleting the parent deletes its child rows too.",
          ],
          example: `CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  amount DECIMAL(10,2),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE enrollments (
  student_id INT,
  course_id INT,
  PRIMARY KEY (student_id, course_id)   -- composite key
);`,
        },
        {
          title: "What is Normalization?",
          summary: "1NF, 2NF, 3NF: remove duplicate data.",
          definition:
            "Normalization organises tables to <b>remove duplicate data</b> and avoid update, insert and delete anomalies.",
          points: [
            "<b>1NF</b>: atomic values (one value per cell), no repeating groups.",
            "<b>2NF</b>: 1NF + every non-key column depends on the <b>whole</b> primary key (no partial dependency).",
            "<b>3NF</b>: 2NF + no column depends on another non-key column (no transitive dependency).",
            "<b>Denormalization</b>: deliberately duplicate data to make reads faster (reporting, dashboards).",
          ],
          compile: {
            title: "Before → after",
            from: "Not normalized",
            to: "Normalized (3NF)",
            input: `orders
| id | customer | city | products         |
| 1  | Pradip   | Pune | Pen, Book        |  ← 2 values in a cell
| 2  | Pradip   | Pune | Bag              |  ← customer repeated`,
            output: `customers  | id | name   | city |
           | 1  | Pradip | Pune |

orders     | id | customer_id |
           | 1  | 1           |
           | 2  | 1           |

order_items| order_id | product |
           | 1        | Pen     |
           | 1        | Book    |
           | 2        | Bag     |`,
          },
        },
        {
          title: "DELETE vs TRUNCATE vs DROP",
          summary: "Removing rows vs removing the table.",
          definition: "All three remove data, but at different levels and with different rollback behaviour.",
          points: [
            "<b>DELETE</b> (DML): removes chosen rows with <code>WHERE</code>; can roll back in a transaction; fires triggers; slower.",
            "<b>TRUNCATE</b> (DDL): removes <b>all</b> rows fast; resets AUTO_INCREMENT; no WHERE; can't roll back in MySQL.",
            "<b>DROP</b> (DDL): deletes the whole table: data, structure, indexes.",
          ],
          example: `DELETE FROM orders WHERE status = 'cancelled';  -- some rows
TRUNCATE TABLE logs;                            -- all rows, keeps table
DROP TABLE temp_import;                         -- table gone`,
        },
        {
          title: "WHERE vs HAVING, GROUP BY and finding duplicates",
          summary: "Filter rows vs filter groups.",
          definition: "<code>WHERE</code> filters rows <b>before</b> grouping; <code>HAVING</code> filters groups <b>after</b> <code>GROUP BY</code>.",
          points: [
            "<code>GROUP BY</code>: groups rows so aggregates work per group: <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>.",
            "Aggregates can't be used in WHERE; use HAVING.",
            "Logical execution order: <b>FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT</b>.",
            "Classic question: find duplicate emails with GROUP BY + HAVING COUNT(*) &gt; 1.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-steps">
    <div class="dg-step"><b>FROM / JOIN</b></div><div class="dg-arrow">→</div>
    <div class="dg-step"><b>WHERE</b><small>filter rows</small></div><div class="dg-arrow">→</div>
    <div class="dg-step"><b>GROUP BY</b></div><div class="dg-arrow">→</div>
    <div class="dg-step gate"><b>HAVING</b><small>filter groups</small></div><div class="dg-arrow">→</div>
    <div class="dg-step"><b>SELECT</b></div><div class="dg-arrow">→</div>
    <div class="dg-step"><b>ORDER BY → LIMIT</b></div>
  </div>
  <p class="dg-cap">This is why a SELECT alias can't be used in WHERE, but can be used in ORDER BY.</p>
</div>`,
          example: `-- Departments with more than 5 active employees
SELECT department, COUNT(*) AS total
FROM employees
WHERE status = 'active'          -- rows
GROUP BY department
HAVING COUNT(*) > 5              -- groups
ORDER BY total DESC;

-- Find duplicate emails
SELECT email, COUNT(*) AS cnt
FROM users
GROUP BY email
HAVING COUNT(*) > 1;`,
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      title: "Queries",
      description: "Joins, subqueries, set operators and window functions.",
      items: [
        {
          title: "Types of JOINs",
          summary: "INNER, LEFT, RIGHT, FULL, SELF, CROSS.",
          definition: "A JOIN combines rows from two or more tables using a related column.",
          points: [
            "<b>INNER JOIN</b>: only rows that match in both tables.",
            "<b>LEFT JOIN</b>: all rows from the left table + matches from the right (NULL if none).",
            "<b>RIGHT JOIN</b>: all rows from the right table + matches from the left.",
            "<b>FULL OUTER JOIN</b>: all rows from both; MySQL has no FULL JOIN, so use <code>LEFT JOIN UNION RIGHT JOIN</code>.",
            "<b>SELF JOIN</b>: a table joined to itself (employee → manager).",
            "<b>CROSS JOIN</b>: every combination (cartesian product).",
          ],
          diagram: `
<div class="dg">
  <svg width="0" height="0" style="position:absolute"><defs><clipPath id="sqlClipA"><circle cx="38" cy="32" r="26"/></clipPath></defs></svg>
  <div class="dg-row" style="justify-content:space-around; text-align:center">
    <div><svg width="110" height="64" viewBox="0 0 110 64">
      <circle cx="38" cy="32" r="26" fill="none" stroke="#64748b"/><circle cx="72" cy="32" r="26" fill="none" stroke="#64748b"/>
      <circle cx="72" cy="32" r="26" fill="#60a5fa" clip-path="url(#sqlClipA)"/></svg>
      <div class="dg-title">INNER JOIN</div></div>
    <div><svg width="110" height="64" viewBox="0 0 110 64">
      <circle cx="38" cy="32" r="26" fill="#60a5fa" stroke="#64748b"/><circle cx="72" cy="32" r="26" fill="none" stroke="#64748b"/></svg>
      <div class="dg-title">LEFT JOIN</div></div>
    <div><svg width="110" height="64" viewBox="0 0 110 64">
      <circle cx="72" cy="32" r="26" fill="#60a5fa" stroke="#64748b"/><circle cx="38" cy="32" r="26" fill="none" stroke="#64748b"/></svg>
      <div class="dg-title">RIGHT JOIN</div></div>
    <div><svg width="110" height="64" viewBox="0 0 110 64">
      <circle cx="38" cy="32" r="26" fill="#60a5fa" stroke="#64748b"/><circle cx="72" cy="32" r="26" fill="#60a5fa" stroke="#64748b"/></svg>
      <div class="dg-title">FULL OUTER</div></div>
  </div>
  <p class="dg-cap">Left circle = users, right circle = orders. Blue = rows returned.</p>
  <table class="dg-table" style="margin-top:8px">
    <tr><th>users</th><th>orders</th><th>INNER JOIN result</th><th>LEFT JOIN result</th></tr>
    <tr><td>1 Pradip</td><td>101 → user 1</td><td>Pradip · 101</td><td>Pradip · 101</td></tr>
    <tr><td>2 Anita</td><td>102 → user 1</td><td>Pradip · 102</td><td>Pradip · 102</td></tr>
    <tr><td>3 Rahul</td><td>103 → user 2</td><td>Anita · 103</td><td>Anita · 103</td></tr>
    <tr><td></td><td></td><td></td><td>Rahul · <b>NULL</b> (no orders)</td></tr>
  </table>
</div>`,
          example: `-- Users with their orders (only users who ordered)
SELECT u.name, o.id AS order_id
FROM users u
INNER JOIN orders o ON o.user_id = u.id;

-- All users, even without orders → users who never ordered
SELECT u.name
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.id IS NULL;

-- Self join: employee and manager
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.id;`,
        },
        {
          title: "Subquery vs JOIN, and the Nth highest salary",
          summary: "Query inside a query.",
          definition:
            "A <b>subquery</b> is a SELECT inside another query. A <b>correlated subquery</b> uses values from the outer query and runs once per outer row.",
          points: [
            "Subqueries can appear in WHERE (<code>IN</code>, <code>EXISTS</code>), FROM (derived table) or SELECT.",
            "JOINs are often faster and clearer for combining data; subqueries read well for filtering.",
            "<code>EXISTS</code> stops at the first match; often better than <code>IN</code> on large sets.",
            "Classic question: second / Nth highest salary.",
          ],
          example: `-- 2nd highest salary
SELECT MAX(salary) FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);

-- Nth highest (N = 3) using LIMIT / OFFSET
SELECT DISTINCT salary FROM employees
ORDER BY salary DESC
LIMIT 1 OFFSET 2;

-- Correlated: employees earning above their department average
SELECT name, salary, department_id
FROM employees e
WHERE salary > (SELECT AVG(salary) FROM employees
                WHERE department_id = e.department_id);

-- EXISTS: users who placed at least one order
SELECT name FROM users u
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id);`,
        },
        {
          title: "UNION vs UNION ALL",
          summary: "Combine results of two queries.",
          definition: "Both stack the results of two SELECTs into one result set.",
          points: [
            "<b>UNION</b>: removes duplicate rows (extra sort/compare, slower).",
            "<b>UNION ALL</b>: keeps all rows including duplicates (faster). Use when duplicates are impossible or wanted.",
            "Both SELECTs need the same number of columns with compatible types.",
            "JOIN combines <b>columns</b> side by side; UNION combines <b>rows</b> one under another.",
          ],
          example: `SELECT email FROM customers
UNION                -- unique emails
SELECT email FROM newsletter_subscribers;

SELECT city FROM customers
UNION ALL            -- keeps duplicates
SELECT city FROM suppliers;`,
        },
        {
          title: "Window functions: ROW_NUMBER, RANK, DENSE_RANK",
          summary: "Calculations across related rows (MySQL 8+).",
          definition:
            "Window functions calculate over a set of rows related to the current row <b>without collapsing them</b> like GROUP BY does. Written with <code>OVER (PARTITION BY … ORDER BY …)</code>.",
          points: [
            "<b>ROW_NUMBER()</b>: 1, 2, 3, 4: always unique.",
            "<b>RANK()</b>: 1, 2, 2, 4: ties share a rank, then a gap.",
            "<b>DENSE_RANK()</b>: 1, 2, 2, 3: ties share a rank, no gap.",
            "<b>PARTITION BY</b>: restart the calculation per group (per department).",
            "Others: <code>SUM() OVER</code> (running total), <code>LAG()</code> / <code>LEAD()</code> (previous/next row).",
          ],
          diagram: `
<div class="dg">
  <table class="dg-table">
    <tr><th>name</th><th>salary</th><th>ROW_NUMBER</th><th>RANK</th><th>DENSE_RANK</th></tr>
    <tr><td>Asha</td><td>90,000</td><td>1</td><td>1</td><td>1</td></tr>
    <tr><td>Ravi</td><td>80,000</td><td>2</td><td>2</td><td>2</td></tr>
    <tr><td>Neha</td><td>80,000</td><td>3</td><td>2</td><td>2</td></tr>
    <tr><td>Amit</td><td>70,000</td><td>4</td><td><b>4</b></td><td><b>3</b></td></tr>
  </table>
</div>`,
          example: `-- Top 2 earners in each department
SELECT * FROM (
  SELECT name, department_id, salary,
         DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rnk
  FROM employees
) t
WHERE rnk <= 2;

-- Running total of sales by date
SELECT sale_date, amount,
       SUM(amount) OVER (ORDER BY sale_date) AS running_total
FROM sales;`,
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      title: "Performance, Transactions & Security",
      description: "Indexes, EXPLAIN, ACID, isolation, stored objects and SQL injection.",
      items: [
        {
          title: "What are Indexes? Clustered vs Non-clustered",
          summary: "Find rows fast without scanning the table.",
          definition:
            "An index is a separate data structure (a <b>B-tree</b> in InnoDB) that lets MySQL find rows quickly, like a book's index, instead of reading every row.",
          points: [
            "<b>Clustered index</b>: the primary key; table rows are physically stored in its order. One per table.",
            "<b>Secondary (non-clustered) index</b>: separate structure pointing to the primary key. Many per table.",
            "<b>Composite index</b> <code>(a, b, c)</code>: follows the <b>leftmost prefix</b> rule: helps <code>a</code>, <code>a,b</code>, <code>a,b,c</code>, not <code>b</code> alone.",
            "Index columns used in WHERE, JOIN, ORDER BY with many distinct values.",
            "Cost: indexes speed up reads but slow down INSERT/UPDATE/DELETE and use storage. Don't index everything.",
            "Indexes are skipped by: functions on the column (<code>WHERE YEAR(date) = 2026</code>), leading wildcard (<code>LIKE '%abc'</code>).",
          ],
          diagram: `
<div class="dg">
  <div class="dg-row">
    <div class="dg-col"><div class="dg-title">Without index: full table scan</div>
      <div class="dg-steps"><div class="dg-step bad"><b>Read all 1,000,000 rows</b><small>check each one</small></div></div></div>
    <div class="dg-col"><div class="dg-title">With B-tree index on email</div>
      <div class="dg-steps">
        <div class="dg-step"><b>Root</b></div><div class="dg-arrow">→</div>
        <div class="dg-step"><b>Branch</b></div><div class="dg-arrow">→</div>
        <div class="dg-step prod"><b>Leaf → row</b><small>~3–4 page reads</small></div>
      </div></div>
  </div>
</div>`,
          example: `CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_orders_user_date ON orders(user_id, created_at);  -- composite

-- Uses idx_orders_user_date (leftmost column user_id)
SELECT * FROM orders WHERE user_id = 5 AND created_at > '2026-01-01';

-- ❌ Can't use it: skips the leftmost column
SELECT * FROM orders WHERE created_at > '2026-01-01';`,
        },
        {
          title: "How do you optimize a slow query? (EXPLAIN)",
          summary: "Find and fix the bottleneck.",
          definition: "Use <code>EXPLAIN</code> to see how MySQL runs a query, then fix what makes it scan too many rows.",
          points: [
            "<b>EXPLAIN</b>: check <code>type</code> (<code>ALL</code> = full scan ❌, <code>ref</code>/<code>const</code> ✔), <code>key</code> (index used), <code>rows</code> (rows examined).",
            "Add the right indexes on WHERE / JOIN / ORDER BY columns.",
            "Select only needed columns, not <code>SELECT *</code>.",
            "Avoid functions on indexed columns; rewrite as ranges.",
            "Paginate with <code>LIMIT</code>; for deep pages use keyset pagination (<code>WHERE id &gt; last_id</code>).",
            "Use the <b>slow query log</b> to find slow queries; cache repeated reads (Redis).",
          ],
          compile: {
            title: "Rewrite so the index can be used",
            from: "Slow (full scan)",
            to: "Fast (uses index)",
            input: `SELECT * FROM orders
WHERE YEAR(created_at) = 2026;

-- EXPLAIN → type: ALL, rows: 1,000,000`,
            output: `SELECT id, amount FROM orders
WHERE created_at >= '2026-01-01'
  AND created_at <  '2027-01-01';

-- EXPLAIN → type: range, key: idx_created_at`,
          },
        },
        {
          title: "Transactions and ACID properties",
          summary: "All-or-nothing database changes.",
          definition:
            "A transaction is a group of SQL statements that succeed or fail <b>as one unit</b>. Transactions follow the ACID properties.",
          points: [
            "<b>Atomicity</b>: all statements succeed, or none do (rollback).",
            "<b>Consistency</b>: data moves from one valid state to another; constraints hold.",
            "<b>Isolation</b>: concurrent transactions don't interfere with each other.",
            "<b>Durability</b>: once committed, changes survive a crash.",
            "Commands: <code>START TRANSACTION</code>, <code>COMMIT</code>, <code>ROLLBACK</code>, <code>SAVEPOINT</code>.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-steps">
    <div class="dg-step"><b>START</b></div><div class="dg-arrow">→</div>
    <div class="dg-step"><b>Debit A −500</b></div><div class="dg-arrow">→</div>
    <div class="dg-step"><b>Credit B +500</b></div><div class="dg-arrow">→</div>
    <div class="dg-step prod"><b>COMMIT</b><small>both saved</small></div>
  </div>
  <div class="dg-steps" style="margin-top:8px">
    <div class="dg-step bad"><b>Error in any step</b></div><div class="dg-arrow">→</div>
    <div class="dg-step bad"><b>ROLLBACK</b><small>neither saved, money not lost</small></div>
  </div>
</div>`,
          example: `START TRANSACTION;

UPDATE accounts SET balance = balance - 500 WHERE id = 1;
UPDATE accounts SET balance = balance + 500 WHERE id = 2;

-- if both succeeded
COMMIT;
-- if anything failed
-- ROLLBACK;`,
        },
        {
          title: "Transaction isolation levels",
          summary: "Balance between consistency and speed.",
          definition: "Isolation levels decide what one transaction can see of another's uncommitted or new changes.",
          points: [
            "<b>Dirty read</b>: reading data another transaction hasn't committed yet.",
            "<b>Non-repeatable read</b>: the same row gives different values within one transaction.",
            "<b>Phantom read</b>: re-running a query returns new rows.",
            "<b>READ UNCOMMITTED</b> → <b>READ COMMITTED</b> → <b>REPEATABLE READ</b> (MySQL InnoDB default) → <b>SERIALIZABLE</b>: safer but slower as you go right.",
            "Locks: <code>SELECT … FOR UPDATE</code> locks rows to prevent concurrent changes (e.g. stock count).",
          ],
          diagram: `
<div class="dg">
  <table class="dg-table">
    <tr><th>Level</th><th>Dirty read</th><th>Non-repeatable read</th><th>Phantom read</th></tr>
    <tr><td>READ UNCOMMITTED</td><td>❌ possible</td><td>❌ possible</td><td>❌ possible</td></tr>
    <tr><td>READ COMMITTED</td><td>✔ prevented</td><td>❌ possible</td><td>❌ possible</td></tr>
    <tr><td><b>REPEATABLE READ</b> (default)</td><td>✔</td><td>✔</td><td>mostly ✔ in InnoDB</td></tr>
    <tr><td>SERIALIZABLE</td><td>✔</td><td>✔</td><td>✔</td></tr>
  </table>
</div>`,
          example: `SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;

START TRANSACTION;
SELECT stock FROM products WHERE id = 7 FOR UPDATE;  -- lock the row
UPDATE products SET stock = stock - 1 WHERE id = 7;
COMMIT;`,
        },
        {
          title: "Views, Stored Procedures, Functions and Triggers",
          summary: "Database objects that hold logic.",
          definition: "MySQL can store reusable queries and logic inside the database.",
          points: [
            "<b>View</b>: saved SELECT used like a virtual table; simplifies queries and hides columns.",
            "<b>Stored procedure</b>: saved block of SQL with parameters, called with <code>CALL</code>; can contain multiple statements and transactions.",
            "<b>Function</b>: returns a single value; usable inside SELECT.",
            "<b>Trigger</b>: runs automatically BEFORE/AFTER INSERT, UPDATE or DELETE. Audit logs.",
            "Trade-off: business logic in the DB is harder to version, test and debug; most apps keep logic in the backend.",
          ],
          example: `CREATE VIEW active_users AS
SELECT id, name, email FROM users WHERE status = 'active';

DELIMITER //
CREATE PROCEDURE get_user_orders(IN p_user_id INT)
BEGIN
  SELECT id, amount FROM orders WHERE user_id = p_user_id;
END //
DELIMITER ;
CALL get_user_orders(5);

CREATE TRIGGER trg_order_audit
AFTER INSERT ON orders
FOR EACH ROW
INSERT INTO order_audit(order_id, action) VALUES (NEW.id, 'created');`,
        },
        {
          title: "SQL Injection and Prepared statements",
          summary: "The #1 database security risk.",
          definition:
            "SQL injection happens when user input is concatenated into a SQL string, letting an attacker change the query. <b>Parameterized (prepared) queries</b> prevent it.",
          points: [
            "Never build SQL by string concatenation with user input.",
            "Use <b>placeholders</b> (<code>?</code>): the driver sends data separately from the SQL, so input can't become code.",
            "ORMs (Sequelize, TypeORM, Prisma, Entity Framework) parameterize by default.",
            "Also: least-privilege DB users, validate input, don't show raw DB errors to users.",
          ],
          compile: {
            title: "Vulnerable vs safe",
            from: "❌ Vulnerable (Node)",
            to: "✔ Safe: parameterized",
            input: `const sql = "SELECT * FROM users WHERE email = '"
  + req.body.email + "'";
db.query(sql);

// input: ' OR '1'='1
// → WHERE email = '' OR '1'='1'  → returns ALL users`,
            output: `const sql = "SELECT * FROM users WHERE email = ?";
db.execute(sql, [req.body.email]);

// input is treated as plain text, never as SQL`,
          },
        },
      ],
    },
  ],
});
