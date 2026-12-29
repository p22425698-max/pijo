(() => {
  const destinations = [
    ["calculator", "Calculator", /calculat|arithmetic/i, "A calculator for everyday arithmetic."],
    ["todo", "To-Do List", /to.?do|task|remind/i, "Organize and complete tasks in your browser."],
    ["budget", "Budget Tracker", /budget|expense|income|finance/i, "Record income and expenses and view your balance."],
    ["notes", "Notes Workspace", /\bnotes?\b|writing/i, "Write and save notes in your browser."],
    ["quiz", "Web Skills Quiz", /quiz|test.*skills/i, "Practice HTML, CSS and JavaScript questions."],
    ["hotel-pos", "Prince Hotel POS", /hotel|restaurant|\bpos\b|kitchen/i, "Explore tables, food orders, kitchen status and sales reports."],
    ["ai", "AI Assistant", /\bai\b|assistant/i, "Ask questions about the portfolio."]
  ];

  window.portfolioGuide = question => {
    if (/contact|email|whatsapp|hire|reach prince/i.test(question)) {
      return {text: "You can contact Prince by email or WhatsApp from the Contact section.", links: [["contact", "Contact Prince"]]};
    }
    if (/service|what can (you|prince) build|offer/i.test(question)) {
      return {text: "Explore websites, business systems, mobile-friendly apps and AI integrations in Services.", links: [["services", "View services"]]};
    }
    if (/about prince|who is prince|about you/i.test(question)) {
      return {text: "Prince Mutua is an aspiring web developer learning HTML, CSS, JavaScript and Python.", links: [["about", "About Prince"]]};
    }
    if (/all projects|what.*(built|projects)|show.*work|portfolio projects/i.test(question)) {
      return {text: "Explore Prince's calculator, to-do list, budget tracker, notes workspace, web quiz and hotel POS.", links: [["work", "Explore all projects"]]};
    }
    const match = destinations.find(item => item[2].test(question));
    return match ? {text: match[3], links: [[match[0], "View " + match[1]]]} : null;
  };
  let worker;
  let active;
  let sequence = 0;
  const context = "You are Prince Mutua's portfolio assistant. Prince is an aspiring web developer learning HTML, CSS, JavaScript and Python. His projects are Calculator, To-Do List, Budget Tracker, Notes Workspace, Web Skills Quiz, AI Assistant and Prince Hotel POS. The POS includes tables, food orders, kitchen status and sales reports. Contact: p22425698@gmail.com. Do not invent clients, qualifications or features. Keep answers short and helpful.";

  function reset() {
    if (worker) worker.terminate();
    worker = null;
  }

  window.portfolioAICancel = () => {
    if (!active) return;
    const reject = active.reject;
    clearTimeout(active.timer);
    active = null;
    reset();
    reject(new Error("AI request cancelled."));
  };

  window.portfolioAIRequest = (messages, progress) => new Promise((resolve, reject) => {
    if (active) {
      reject(new Error("A reply is already being generated."));
      return;
    }
    try {
      if (!worker) worker = new Worker(new URL("ai-worker.js", document.baseURI), {type: "module"});
    } catch (error) {
      reject(error);
      return;
    }
    const id = ++sequence;
    const finish = () => {
      clearTimeout(active.timer);
      active = null;
    };
    active = {
      reject,
      timer: setTimeout(() => {
        finish();
        reset();
        reject(new Error("The model took too long to load or respond."));
      }, 1200000)
    };
    worker.onmessage = event => {
      if (!active || event.data.id !== id) return;
      if (event.data.type === "progress") progress(event.data.text);
      if (event.data.type === "answer") {
        finish();
        resolve(new Response(JSON.stringify({answer: event.data.text}), {
          headers: {"Content-Type": "application/json"}
        }));
      }
      if (event.data.type === "error") {
        finish();
        reset();
        reject(new Error(event.data.text));
      }
    };
    worker.onerror = () => {
      if (!active) return;
      finish();
      reset();
      reject(new Error("The AI worker could not load."));
    };
    progress("Preparing the AI model. The first download may take a while.");
    worker.postMessage({id, context, messages: messages.slice(-6)});
  });
})();
