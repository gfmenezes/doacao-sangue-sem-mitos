"use strict";

/*
  CONFIGURAÇÃO DO FORMULÁRIO DE FEEDBACK
  -------------------------------------
  Quando o formulário real estiver pronto, cole a URL pública entre as aspas abaixo.
  Exemplo: const FEEDBACK_FORM_URL = "URL_PUBLICA_DO_FORMULARIO";

  Enquanto estiver vazio, o botão de feedback fica desativado e o site informa
  claramente que o formulário ainda será adicionado.
*/
const FEEDBACK_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeJm69SWFJDK1-YvJNKRH9dMNLtrAxY1MjttU2C35tUKFaR3Q/viewform";

function configureFeedbackLink() {
  const link = document.querySelector("[data-feedback-link]");
  const status = document.querySelector("[data-feedback-status]");

  if (!link) {
    return;
  }

  const formUrl = FEEDBACK_FORM_URL.trim();

  if (!formUrl) {
    link.setAttribute("aria-disabled", "true");
    link.addEventListener("click", (event) => {
      event.preventDefault();
      if (status) {
        status.textContent = "O formulário de feedback ainda será adicionado. Por enquanto, este botão está desativado.";
      }
    });
    return;
  }

  link.href = formUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.removeAttribute("aria-disabled");

  if (status) {
    status.textContent = "O formulário abrirá em uma nova aba. Não informe dados de saúde.";
  }
}

function configureQuiz() {
  const questions = Array.from(document.querySelectorAll(".quiz-question"));
  const progress = document.getElementById("quiz-progress");
  const result = document.getElementById("quiz-result");
  const resetButton = document.getElementById("quiz-reset");

  if (!questions.length || !progress || !result) {
    return;
  }

  const answered = new Set();
  let correctAnswers = 0;

  function updateQuizStatus() {
    progress.textContent = `${answered.size} de ${questions.length} perguntas respondidas`;

    if (answered.size === 0) {
      result.textContent = "Responda às perguntas para ver seu resultado aqui.";
      return;
    }

    if (answered.size < questions.length) {
      result.textContent = `Você respondeu ${answered.size} de ${questions.length} perguntas e acertou ${correctAnswers} até agora. Continue para concluir o quiz.`;
      return;
    }

    result.textContent = `Quiz concluído: você acertou ${correctAnswers} de ${questions.length}. Agora confira o passo a passo, os postos de coleta e o checklist.`;
  }

  questions.forEach((question, questionIndex) => {
    const correctAnswer = question.dataset.correct;
    const options = Array.from(question.querySelectorAll(".quiz-option"));
    const feedback = question.querySelector(".quiz-feedback");

    options.forEach((option) => {
      option.addEventListener("click", () => {
        if (answered.has(questionIndex)) {
          return;
        }

        const selectedAnswer = option.dataset.answer;
        const isCorrect = selectedAnswer === correctAnswer;

        answered.add(questionIndex);
        if (isCorrect) {
          correctAnswers += 1;
        }

        options.forEach((item) => {
          item.disabled = true;
          item.setAttribute("aria-pressed", item === option ? "true" : "false");

          if (item.dataset.answer === correctAnswer) {
            item.classList.add("is-correct");
          } else if (item === option) {
            item.classList.add("is-wrong");
          }
        });

        if (feedback) {
          const prefix = isCorrect ? "Resposta correta. " : "Não foi dessa vez. ";
          feedback.textContent = prefix + feedback.textContent.trim();
          feedback.hidden = false;
        }

        updateQuizStatus();
      });
    });
  });

  if (resetButton) {
    resetButton.addEventListener("click", () => {
      answered.clear();
      correctAnswers = 0;

      questions.forEach((question) => {
        const options = question.querySelectorAll(".quiz-option");
        const feedback = question.querySelector(".quiz-feedback");

        options.forEach((option) => {
          option.disabled = false;
          option.removeAttribute("aria-pressed");
          option.classList.remove("is-correct", "is-wrong");
        });

        if (feedback) {
          feedback.textContent = feedback.textContent
            .replace(/^Resposta correta\.\s*/, "")
            .replace(/^Não foi dessa vez\.\s*/, "");
          feedback.hidden = true;
        }
      });

      updateQuizStatus();
    });
  }

  updateQuizStatus();
}

function configureChecklist() {
  const items = Array.from(document.querySelectorAll(".checklist-item"));
  const progress = document.getElementById("checklist-progress");

  if (!items.length || !progress) {
    return;
  }

  function updateChecklistProgress() {
    const checkedItems = items.filter((item) => item.checked).length;
    progress.textContent = `${checkedItems} de ${items.length} itens marcados`;
  }

  items.forEach((item) => {
    item.addEventListener("change", updateChecklistProgress);
  });

  updateChecklistProgress();
}

configureFeedbackLink();
configureQuiz();
configureChecklist();
