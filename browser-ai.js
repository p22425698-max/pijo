(() => {
  let enginePromise = null;
  const model = "Qwen3-1.7B-q4f16_1-MLC";
  const instructions = "You are Prince Mutua's portfolio assistant. " +
    "Prince is learning HTML, CSS, JavaScript and Python. " +
    "Projects include Calculator, To-Do List, Budget Tracker, Notes Workspace, " +
    "Web Skills Quiz and Prince Hotel POS. The POS demonstrates tables, " +
    "food orders, kitchen status and sales reports. Contact: p22425698@gmail.com. " +
    "Answer clearly. Do not invent clients or qualifications.";

  window.portfolioAIRequest = async (messages, progress) => {
    try {
      if (!window.isSecureContext || !navigator.gpu) {
        throw new Error("This browser needs WebGPU on HTTPS or localhost.");
      }
      if (!enginePromise) {
        progress("Loading AI library and model. The first download may take a while.");
        enginePromise = (async () => {
          const webllm = await import("https://esm.run/@mlc-ai/web-llm@0.2.89");
          return webllm.CreateMLCEngine(model, {
            initProgressCallback: report => progress(report.text)
          });
        })().catch(error => {
          enginePromise = null;
          throw error;
        });
      }
      const engine = await enginePromise;
      progress("Generating reply...");
      const result = await engine.chat.completions.create({
        messages: [{role: "system", content: instructions}, ...messages],
        max_tokens: 400
      });
      const answer = result.choices[0]?.message?.content;
      if (!answer) throw new Error("The model returned an empty reply.");
      return new Response(JSON.stringify({answer}), {
        status: 200, headers: {"Content-Type": "application/json"}
      });
    } catch (error) {
      console.error("Browser AI:", error);
      progress("AI could not load. Check WebGPU, available memory and your connection.");
      throw error;
    }
  };
})();
