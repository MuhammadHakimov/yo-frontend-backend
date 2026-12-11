
import tests from "../data/tests.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const testsFile = path.join(__dirname, "../data/tests.js");

const writeTestsFile = (updatedTests) => {
  const content = `const tests = ${JSON.stringify(
    updatedTests,
    null,
    2
  )};

export default tests;
`;

  fs.writeFileSync(testsFile, content, "utf-8");
};

const getTests = () => {
  return JSON.parse(JSON.stringify(tests));
};

const flattenTests = (data) => {
  const result = [];

  Object.entries(data).forEach(([technology, questions]) => {
    if (!Array.isArray(questions)) return;

    questions.forEach((question, index) => {
      result.push({
        id: question.id ?? `${technology.toLowerCase()}-${index + 1}`,
        technology,
        question: question.question,
        options: question.options,
        answer: question.answer,
        explanation: question.explanation || "",
      });
    });
  });

  return result;
};

export const getAllTestsController = (req, res) => {
  try {
    let result = flattenTests(getTests());

    const { technology } = req.query;

    if (technology) {
      result = result.filter(
        (test) =>
          test.technology.toLowerCase() === technology.toLowerCase()
      );
    }

    return res.status(200).json(result);
  } catch (error) {
    console.error("Get tests error:", error);

    return res.status(500).json({
      message: "Хатогӣ ҳангоми гирифтани тестҳо",
      error: error.message,
    });
  }
};

export const getTestByIdController = (req, res) => {
  try {
    const { id } = req.params;
    const allTests = flattenTests(getTests());

    const test = allTests.find(
      (item) => String(item.id) === String(id)
    );

    if (!test) {
      return res.status(404).json({
        message: "Тест ёфт нашуд",
      });
    }

    return res.status(200).json(test);
  } catch (error) {
    console.error("Get test error:", error);

    return res.status(500).json({
      message: "Хатогӣ ҳангоми гирифтани тест",
    });
  }
};

export const createTestController = (req, res) => {
  try {
    const { technology, question, options, answer, explanation } = req.body;

    if (!technology || !question) {
      return res.status(400).json({
        message: "Технология ва савол ҳатмист",
      });
    }

    if (!Array.isArray(options) || options.length === 0) {
      return res.status(400).json({
        message: "Ақаллан як вариант лозим аст",
      });
    }

    const currentTests = getTests();

    if (!Array.isArray(currentTests[technology])) {
      currentTests[technology] = [];
    }

    const newQuestion = {
      id: Date.now(),
      question,
      options,
      answer: Number(answer) || 0,
      explanation: explanation || "",
    };

    currentTests[technology].push(newQuestion);
    writeTestsFile(currentTests);

    return res.status(201).json({
      message: "Тест бомуваффақият илова шуд",
      test: {
        ...newQuestion,
        technology,
      },
    });
  } catch (error) {
    console.error("Create test error:", error);

    return res.status(500).json({
      message: "Хатогӣ ҳангоми илова кардани тест",
    });
  }
};

export const updateTestController = (req, res) => {
  try {
    const { id } = req.params;
    const { technology, question, options, answer, explanation } = req.body;

    if (!technology || !question) {
      return res.status(400).json({
        message: "Технология ва савол ҳатмист",
      });
    }

    if (!Array.isArray(options) || options.length === 0) {
      return res.status(400).json({
        message: "Ақаллан як вариант лозим аст",
      });
    }

    const currentTests = getTests();
    const allTests = flattenTests(currentTests);

    const oldTest = allTests.find(
      (test) => String(test.id) === String(id)
    );

    if (!oldTest) {
      return res.status(404).json({
        message: "Тест ёфт нашуд",
      });
    }

    const oldQuestions = currentTests[oldTest.technology];

    const oldIndex = oldQuestions.findIndex(
      (item) => String(item.id) === String(oldTest.id)
    );

    if (oldIndex === -1) {
      return res.status(404).json({
        message: "Тест ёфт нашуд",
      });
    }

    const updatedQuestion = {
      ...oldQuestions[oldIndex],
      question,
      options,
      answer: Number(answer) || 0,
      explanation: explanation || "",
    };

    if (oldTest.technology === technology) {
      oldQuestions[oldIndex] = updatedQuestion;
    } else {
      oldQuestions.splice(oldIndex, 1);

      if (!Array.isArray(currentTests[technology])) {
        currentTests[technology] = [];
      }

      currentTests[technology].push(updatedQuestion);
    }

    writeTestsFile(currentTests);

    return res.status(200).json({
      message: "Тест бомуваффақият таҳрир шуд",
      test: {
        ...updatedQuestion,
        technology,
      },
    });
  } catch (error) {
    console.error("Update test error:", error);

    return res.status(500).json({
      message: "Хатогӣ ҳангоми таҳрири тест",
    });
  }
};

export const deleteTestController = (req, res) => {
  try {
    const { id } = req.params;
    const currentTests = getTests();
    const allTests = flattenTests(currentTests);

    const test = allTests.find(
      (item) => String(item.id) === String(id)
    );

    if (!test) {
      return res.status(404).json({
        message: "Тест ёфт нашуд",
      });
    }

    const questions = currentTests[test.technology];

    const index = questions.findIndex(
      (item) => String(item.id) === String(test.id)
    );

    if (index === -1) {
      return res.status(404).json({
        message: "Тест ёфт нашуд",
      });
    }

    questions.splice(index, 1);
    writeTestsFile(currentTests);

    return res.status(200).json({
      message: "Тест бомуваффақият нест карда шуд",
    });
  } catch (error) {
    console.error("Delete test error:", error);

    return res.status(500).json({
      message: "Хатогӣ ҳангоми нест кардани тест",
    });
  }
};
