
import { pool } from "../config/db.js";

const getUserId = (req) => {
  return String(req.user.id);
};

const getLocalizedValue = (value, language = "tj") => {
  if (!value) return "";

  if (typeof value === "string") {
    return value;
  }

  return (
    value[language] ||
    value.tj ||
    value.ru ||
    value.en ||
    ""
  );
};

const asyncHandler = (handler) => {
  return async (req, res, next) => {
    try {
      await handler(req, res, next);
    } catch (error) {
      console.error("CodeSpace error:", error);

      if (res.headersSent) {
        return next(error);
      }

      return res.status(500).json({
        message: "Хатои дохилии сервер",
      });
    }
  };
};

const validateCode = (code, rules = {}) => {
  const files =
    typeof code === "string"
      ? { "index.html": code }
      : code || {};

  const errors = [];

  if (
    rules.requiredFiles &&
    Array.isArray(rules.requiredFiles)
  ) {
    for (const file of rules.requiredFiles) {
      if (!files[file] || !String(files[file]).trim()) {
        errors.push(`Файли ${file} ҳатмист.`);
      }
    }
  }

  if (rules.contains && Array.isArray(rules.contains)) {
    for (const item of rules.contains) {
      const fileName = item.file;
      const expected = item.value;

      const content = String(files[fileName] || "");

      if (!content.includes(expected)) {
        errors.push(
          `Дар файли ${fileName} бояд ${expected} мавҷуд бошад.`
        );
      }
    }
  }

  if (rules.minLength) {
    for (const [fileName, minLength] of Object.entries(
      rules.minLength
    )) {
      const content = String(files[fileName] || "");

      if (content.length < Number(minLength)) {
        errors.push(
          `Дар файли ${fileName} код кам аст.`
        );
      }
    }
  }

  if (rules.maxLength) {
    for (const [fileName, maxLength] of Object.entries(
      rules.maxLength
    )) {
      const content = String(files[fileName] || "");

      if (content.length > Number(maxLength)) {
        errors.push(
          `Ҳаҷми коди файли ${fileName} аз ҳад зиёд аст.`
        );
      }
    }
  }

  return {
    isCorrect: errors.length === 0,
    errors,
  };
};

export const getTasks = asyncHandler(async (req, res) => {
  const {
    technology,
    framework,
    difficulty,
    language = "tj",
  } = req.query;

  const conditions = ["is_active = TRUE"];
  const values = [];

  if (technology) {
    values.push(technology);
    conditions.push(`technology = $${values.length}`);
  }

  if (framework) {
    values.push(framework);
    conditions.push(`framework = $${values.length}`);
  }

  if (difficulty) {
    values.push(difficulty);
    conditions.push(`difficulty = $${values.length}`);
  }

  const result = await pool.query(
    `SELECT *
     FROM codespace_tasks
     WHERE ${conditions.join(" AND ")}
     ORDER BY order_number ASC, id ASC`,
    values
  );

  const tasks = result.rows.map((task) => ({
    ...task,
    title: getLocalizedValue(task.title, language),
    description: getLocalizedValue(
      task.description,
      language
    ),
  }));

  res.json({
    success: true,
    tasks,
  });
});

export const getTaskById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const language = req.query.language || "tj";

  const result = await pool.query(
    `SELECT *
     FROM codespace_tasks
     WHERE id = $1 AND is_active = TRUE`,
    [id]
  );

  if (!result.rows.length) {
    return res.status(404).json({
      message: "Масъала ёфт нашуд",
    });
  }

  const task = result.rows[0];

  res.json({
    success: true,
    task: {
      ...task,
      title: getLocalizedValue(task.title, language),
      description: getLocalizedValue(
        task.description,
        language
      ),
    },
  });
});

export const createProject = asyncHandler(async (req, res) => {
  const userId = getUserId(req);

  const {
    name,
    description = "",
    technology = "html",
    framework = "css",
    files = {},
  } = req.body;

  if (!name || !String(name).trim()) {
    return res.status(400).json({
      message: "Номи лоиҳа ҳатмист",
    });
  }

  if (
    typeof files !== "object" ||
    files === null ||
    Array.isArray(files)
  ) {
    return res.status(400).json({
      message: "Формати файлҳо нодуруст аст",
    });
  }

  if (JSON.stringify(files).length > 1000000) {
    return res.status(413).json({
      message: "Ҳаҷми лоиҳа аз ҳад зиёд аст",
    });
  }

  const result = await pool.query(
    `INSERT INTO codespace_projects
      (user_id, name, description, technology, framework, files)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [
      userId,
      String(name).trim(),
      description,
      technology,
      framework,
      JSON.stringify(files),
    ]
  );

  res.status(201).json({
    success: true,
    message: "Лоиҳа бомуваффақият сохта шуд",
    project: result.rows[0],
  });
});

export const getProjects = asyncHandler(async (req, res) => {
  const userId = getUserId(req);

  const result = await pool.query(
    `SELECT *
     FROM codespace_projects
     WHERE user_id = $1
     ORDER BY updated_at DESC`,
    [userId]
  );

  res.json({
    success: true,
    projects: result.rows,
  });
});

export const getProjectById = asyncHandler(
  async (req, res) => {
    const userId = getUserId(req);
    const { id } = req.params;

    const result = await pool.query(
      `SELECT *
       FROM codespace_projects
       WHERE id = $1 AND user_id = $2`,
      [id, userId]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        message: "Лоиҳа ёфт нашуд",
      });
    }

    res.json({
      success: true,
      project: result.rows[0],
    });
  }
);

export const updateProject = asyncHandler(
  async (req, res) => {
    const userId = getUserId(req);
    const { id } = req.params;

    const {
      name,
      description,
      technology,
      framework,
      files,
    } = req.body;

    if (
      files !== undefined &&
      (
        typeof files !== "object" ||
        files === null ||
        Array.isArray(files)
      )
    ) {
      return res.status(400).json({
        message: "Формати файлҳо нодуруст аст",
      });
    }

    if (
      files !== undefined &&
      JSON.stringify(files).length > 1000000
    ) {
      return res.status(413).json({
        message: "Ҳаҷми лоиҳа аз ҳад зиёд аст",
      });
    }

    const result = await pool.query(
      `UPDATE codespace_projects
       SET
         name = COALESCE($1, name),
         description = COALESCE($2, description),
         technology = COALESCE($3, technology),
         framework = COALESCE($4, framework),
         files = COALESCE($5::jsonb, files),
         updated_at = CURRENT_TIMESTAMP
       WHERE id = $6 AND user_id = $7
       RETURNING *`,
      [
        name === undefined ? null : name,
        description === undefined ? null : description,
        technology === undefined ? null : technology,
        framework === undefined ? null : framework,
        files === undefined ? null : JSON.stringify(files),
        id,
        userId,
      ]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        message: "Лоиҳа ёфт нашуд",
      });
    }

    res.json({
      success: true,
      message: "Лоиҳа навсозӣ шуд",
      project: result.rows[0],
    });
  }
);

export const deleteProject = asyncHandler(
  async (req, res) => {
    const userId = getUserId(req);
    const { id } = req.params;

    const result = await pool.query(
      `DELETE FROM codespace_projects
       WHERE id = $1 AND user_id = $2
       RETURNING id`,
      [id, userId]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        message: "Лоиҳа ёфт нашуд",
      });
    }

    res.json({
      success: true,
      message: "Лоиҳа нест карда шуд",
    });
  }
);

export const submitTask = asyncHandler(
  async (req, res) => {
    const userId = getUserId(req);
    const { id } = req.params;
    const { code } = req.body;

    if (
      !code ||
      typeof code !== "object" ||
      Array.isArray(code)
    ) {
      return res.status(400).json({
        message: "Коди фиристодашуда нодуруст аст",
      });
    }

    if (JSON.stringify(code).length > 1000000) {
      return res.status(413).json({
        message: "Ҳаҷми код аз ҳад зиёд аст",
      });
    }

    const client = await pool.connect();

    try {
      await client.query("BEGIN");

      const taskResult = await client.query(
        `SELECT *
         FROM codespace_tasks
         WHERE id = $1 AND is_active = TRUE
         FOR UPDATE`,
        [id]
      );

      if (!taskResult.rows.length) {
        await client.query("ROLLBACK");

        return res.status(404).json({
          message: "Масъала ёфт нашуд",
        });
      }

      const task = taskResult.rows[0];

      const validation = validateCode(
        code,
        task.validation_rules || {}
      );

      let xpEarned = 0;
      let alreadyCompleted = false;

      if (validation.isCorrect) {
        const completionResult = await client.query(
          `INSERT INTO codespace_task_completions
            (user_id, task_id, xp_earned)
           VALUES ($1, $2, $3)
           ON CONFLICT (user_id, task_id) DO NOTHING
           RETURNING id`,
          [
            userId,
            task.id,
            Math.max(0, Number(task.xp_reward) || 0),
          ]
        );

        alreadyCompleted =
          completionResult.rows.length === 0;

        if (!alreadyCompleted) {
          xpEarned = Math.max(
            0,
            Number(task.xp_reward) || 0
          );

          await client.query(
            `UPDATE users
             SET
               xp = COALESCE(xp, 0) + $1,
               level = (
                 ARRAY['Beginner','Junior','Middle','Senior']::text[]
               )[
                 GREATEST(
                   COALESCE(
                     array_position(
                       ARRAY['Beginner','Junior','Middle','Senior']::text[],
                       level::text
                     ),
                     1
                   ),
                   CASE
                     WHEN COALESCE(xp, 0) + $1 < 1500 THEN 1
                     WHEN COALESCE(xp, 0) + $1 < 3100 THEN 2
                     WHEN COALESCE(xp, 0) + $1 < 4700 THEN 3
                     ELSE 4
                   END
                 )
               ]
             WHERE id = $2`,
            [xpEarned, userId]
          );
        }
      }

      await client.query(
        `INSERT INTO codespace_submissions
          (user_id, task_id, code, is_correct, xp_earned)
         VALUES ($1, $2, $3, $4, $5)`,
        [
          userId,
          task.id,
          JSON.stringify(code),
          validation.isCorrect,
          xpEarned,
        ]
      );

      await client.query("COMMIT");

      res.json({
        success: true,
        isCorrect: validation.isCorrect,
        alreadyCompleted,
        xpEarned,
        errors: validation.errors,
        message: validation.isCorrect
          ? alreadyCompleted
            ? "Ин масъала қаблан иҷро шудааст"
            : "Офарин! Масъала дуруст иҷро шуд"
          : "Ҷавоб нодуруст аст. Бори дигар кӯшиш кун",
      });
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }
);

export const getProgress = asyncHandler(
  async (req, res) => {
    const userId = getUserId(req);

    const [tasksResult, completedResult, xpResult] =
      await Promise.all([
        pool.query(
          `SELECT COUNT(*)::int AS total
           FROM codespace_tasks
           WHERE is_active = TRUE`
        ),

        pool.query(
          `SELECT COUNT(*)::int AS completed
           FROM codespace_task_completions
           WHERE user_id = $1`,
          [userId]
        ),

        pool.query(
          `SELECT xp, level
           FROM users
           WHERE id = $1`,
          [userId]
        ),
      ]);

    const totalTasks = tasksResult.rows[0].total;
    const completedTasks = completedResult.rows[0].completed;
    const user = xpResult.rows[0];

    res.json({
      success: true,
      progress: {
        totalTasks,
        completedTasks,
        remainingTasks: Math.max(
          0,
          totalTasks - completedTasks
        ),
        percentage:
          totalTasks > 0
            ? Math.round(
                (completedTasks / totalTasks) * 100
              )
            : 0,
        xp: Number(user?.xp || 0),
        level: user?.level || "Beginner",
      },
    });
  }
);
